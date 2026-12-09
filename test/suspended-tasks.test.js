'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resumeSaved } = require('../src/suspended-tasks');

const impossible = { kind: 'acquire', item: 'bedrock', status: 'blocked', impossible: true };
const legacyImpossible = { kind: 'acquire', item: 'bedrock', status: 'blocked', lastError: 'No supported survival acquisition for bedrock' };
const done = { kind: 'craft', item: 'oak_planks', status: 'complete' };
const build = { kind: 'build', buildId: 'house-1', status: 'blocked', lastError: 'Waiting for the player to clear the site' };

test('resume after completed work does not revive an older impossible request', () => {
  for (const previous of [impossible, legacyImpossible]) {
    const saved = { ...done, suspendedTasks: [previous] };
    assert.equal(resumeSaved(saved), saved);
  }
});

test('resume does not relaunch a parked impossible current request when nothing else is waiting', () => {
  for (const saved of [impossible, legacyImpossible]) {
    assert.equal(resumeSaved(saved), null);
    assert.equal(resumeSaved(saved, { currentOnly: true }), saved, 'maintenance mode remains unchanged');
  }
});

test('ordinary blocked work can still be resumed under an impossible request or on its own', () => {
  const saved = { ...impossible, suspendedTasks: [build] };
  assert.deepEqual(resumeSaved(saved), { ...build, suspendedTasks: [] });
  assert.equal(resumeSaved(build), build);
});
