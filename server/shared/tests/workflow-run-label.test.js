import assert from 'node:assert/strict';
import test from 'node:test';

import { formatWorkflowRunLabel } from '../workflow-run-label.js';

test('formatWorkflowRunLabel trims a non-empty label', () => {
  assert.equal(formatWorkflowRunLabel('  Nightly release  '), 'Nightly release');
});

test('formatWorkflowRunLabel uses the fallback for a blank label', () => {
  assert.equal(formatWorkflowRunLabel('   '), 'Unnamed workflow run');
});
