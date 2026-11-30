import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { checkTlc, checkVitest, guardCompleted, parseProgress } from './checks.mjs';

const row = (status = 'completed') => `| 001-test | 2026-11-25 | test | ${status} | 講師レビュー済み | - | 考察 | learner: reviewed |`;
const registry = { samples: { lean: { modules: ['Samples.Basic'] } }, exercises: [{ id: '001-test', lean: { modules: ['Exercises.Test'], declarations: ['Test.proof'] } }] };

test('metadata CLI identifies invalid revisions and protects completed requirements', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'formal-metadata-'));
  const write = (file, contents) => writeFileSync(path.join(root, file), contents);
  for (const dir of ['scripts', 'lean/Samples', 'lean/Exercises', 'tla/specs']) {
    mkdirSync(path.join(root, dir), { recursive: true });
  }
  for (const file of ['scripts/verify.mjs', 'scripts/checks.mjs', 'toolchains.json', 'lean/lean-toolchain']) {
    cpSync(new URL(`../${file}`, import.meta.url), path.join(root, file));
  }
  for (const file of ['lean/Samples/Basic.lean', 'lean/Exercises/Test.lean', 'tla/specs/Test.tla', 'tla/specs/Test.cfg']) {
    write(file, '');
  }
  const checks = { version: 1, ...structuredClone(registry) };
  checks.samples.lean.declarations = ['Basic.proof'];
  checks.exercises[0].tla = [{
    module: 'specs/Test.tla',
    config: 'specs/Test.cfg',
    expected: { kind: 'invariant-violation', invariant: 'TypeOK', trace: ['value = 0'] },
  }];
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' };
  const git = (...args) => execFileSync('git', args, { cwd: root, env, encoding: 'utf8' }).trim();
  git('init', '--quiet', '--object-format=sha1');
  const commit = (message, progress, entries = checks) => {
    write('progress.md', progress + '\n');
    write('checks.json', JSON.stringify(entries));
    git('add', '--', 'progress.md', 'checks.json');
    git('-c', 'user.name=Metadata fixture', '-c', 'user.email=fixture@example.invalid',
      'commit', '--quiet', '--allow-empty', '-m', message);
    return git('rev-parse', 'HEAD');
  };
  const verify = (base, expectedError) => {
    const result = spawnSync(process.execPath, ['scripts/verify.mjs', 'metadata'], {
      cwd: root, env: { ...env, VERIFY_BASE: base }, encoding: 'utf8', timeout: 10_000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, expectedError ? 1 : 0, result.stdout + result.stderr);
    if (expectedError) assert.ok(result.stderr.includes(expectedError), result.stderr);
    else assert.match(result.stdout, /Previously completed requirements preserved/);
  };

  const valid = commit('Valid baseline', row());
  const invalid = commit('Misspelled status', row('complete'));
  const unknownStatus = 'Unknown status for 001-test: complete';
  verify('', `HEAD progress.md: ${unknownStatus}`);
  verify(valid, `HEAD progress.md: ${unknownStatus}`);
  const fixed = commit('Correct status', row());
  verify(invalid, `VERIFY_BASE (${invalid}) progress.md: ${unknownStatus}`);
  commit('Following revision', row());
  verify(fixed);

  const comparison = `HEAD vs VERIFY_BASE (${fixed}) checks.json / progress.md:`;
  const downgraded = `${comparison} 001-test: completed exercise cannot be downgraded/removed`;
  commit('Remove completed exercise', '', { ...checks, exercises: [] });
  verify(fixed, downgraded);
  commit('Downgrade completed exercise', row('in-progress'));
  verify(fixed, downgraded);
  const removed = structuredClone(checks);
  delete removed.exercises[0].lean;
  commit('Remove required Lean check', row(), removed);
  verify(fixed, `${comparison} 001-test.lean: removed object`);
  const weakened = structuredClone(checks);
  weakened.exercises[0].tla[0].expected = { kind: 'success' };
  commit('Weaken required TLC expectation', row(), weakened);
  verify(fixed, `${comparison} 001-test.tla: removed or changed requirement`);
  commit('Omit completion approval', row().replace('learner: reviewed', '-'));
  verify(fixed, 'HEAD progress.md: 001-test: learner/instructor approval required');
});

test('progress rejects unknown states, duplicates, and unreviewed completion', () => {
  assert.throws(() => parseProgress(row('complete')), /Unknown status/);
  assert.throws(() => parseProgress(row() + '\n' + row()), /Duplicate/);
  assert.throws(() => parseProgress(row().replace('講師レビュー済み', '未評価')), /comprehension/);
  assert.throws(() => parseProgress(row().replace('learner: reviewed', '-')), /approval/);
});

test('completed requirements cannot be deleted, downgraded, or weakened', () => {
  const before = parseProgress(row());
  assert.throws(() => guardCompleted(registry, before, registry, parseProgress(row('pending'))), /downgraded/);
  const after = structuredClone(registry);
  after.exercises[0].lean.declarations = [];
  assert.throws(() => guardCompleted(registry, before, after, before), /removed or changed/);
  assert.throws(() => guardCompleted(registry, before, { ...registry, samples: {} }, before), /removed/);
  const extended = structuredClone(registry);
  extended.exercises[0].lean.declarations.push('Test.secondProof');
  assert.doesNotThrow(() => guardCompleted(registry, before, extended, before));
});

const message = (code, level, body = '') => `@!@!@STARTMSG ${code}:${level} @!@!@\n${body}\n@!@!@ENDMSG ${code} @!@!@\n`;
const expected = { kind: 'invariant-violation', invariant: 'TypeOK', trace: ['count = 0', 'count = 1'] };
const violation = message(2110, 1, 'Invariant TypeOK is violated.') + message(2121, 1) + message(2217, 4, 'count = 0') + message(2217, 4, 'count = 1') + message(2186, 0);

test('TLC expects the exact safety failure, invariant, and ordered trace', () => {
  assert.doesNotThrow(() => checkTlc(12, violation, expected));
  assert.throws(() => checkTlc(1, violation, expected), /exit code/);
  assert.throws(() => checkTlc(12, violation.replace('TypeOK', 'Other'), expected), /invariant/);
  assert.throws(() => checkTlc(12, violation.replace('count = 1', 'count = 2'), expected), /state 2/);
  assert.throws(() => checkTlc(12, violation + message(1000, 1, 'exception'), expected), /Unexpected TLC error/);
  assert.throws(() => checkTlc(150, message(3002, 1, 'syntax error'), expected), /did not finish/);
  assert.throws(() => checkTlc(0, violation, { kind: 'success' }), /errors/);
  assert.throws(() => checkTlc(0, message(2186, 0), { kind: 'success' }), /success result/);
});

test('a skipped, empty, or missing Vitest test cannot satisfy completion', () => {
  const report = { success: true, testResults: [{ name: '/lab/a.test.ts', assertionResults: [{ status: 'passed' }] }] };
  assert.doesNotThrow(() => checkVitest(report, ['a.test.ts'], '/lab'));
  report.testResults[0].assertionResults[0].status = 'pending';
  assert.throws(() => checkVitest(report, ['a.test.ts'], '/lab'), /Skipped/);
  report.testResults[0].assertionResults = [];
  assert.throws(() => checkVitest(report, ['a.test.ts'], '/lab'), /No tests/);
  assert.throws(() => checkVitest(report, ['missing.test.ts'], '/lab'), /not run/);
});


test('completed TLC expectations preserve counterexample order', () => {
  const before = { samples: {}, exercises: [{ id: '001-test', tla: [{ expected: { kind: 'invariant-violation', trace: ['x = 0', 'x = 1'] } }] }] };
  const after = structuredClone(before);
  after.exercises[0].tla[0].expected.trace.reverse();
  assert.throws(() => guardCompleted(before, parseProgress(row()), after, parseProgress(row())), /removed or changed/);
});
