import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCardTilt,
  getToolNote,
  toggleSelectedTool,
  TOOL_PRODUCTION_NOTES,
} from './cardInteraction';
import {skills} from './content/portfolio.js';

test('computeCardTilt returns centered neutral tilt at center point', () => {
  const tilt = computeCardTilt(100, 50, 200, 100, 8);
  assert.deepEqual(tilt, {
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
  });
});

test('computeCardTilt tilts toward corners and clamps out-of-bounds coordinates', () => {
  const topLeft = computeCardTilt(-20, -10, 200, 100, 6);
  assert.deepEqual(topLeft, {
    rotateX: 6,
    rotateY: -6,
    spotX: 0,
    spotY: 0,
  });

  const bottomRight = computeCardTilt(240, 150, 200, 100, 6);
  assert.deepEqual(bottomRight, {
    rotateX: -6,
    rotateY: 6,
    spotX: 100,
    spotY: 100,
  });
});

test('computeCardTilt safely handles zero or invalid dimensions', () => {
  assert.deepEqual(computeCardTilt(10, 10, 0, 100, 6), {
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
  });
  assert.deepEqual(computeCardTilt(10, 10, Number.NaN, 100, 6), {
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
  });
});

test('toggleSelectedTool switches selection and toggles off on repeat click', () => {
  assert.equal(toggleSelectedTool(null, 'Terraform'), 'Terraform');
  assert.equal(toggleSelectedTool('Terraform', 'Kubernetes'), 'Kubernetes');
  assert.equal(toggleSelectedTool('Kubernetes', 'Kubernetes'), null);
});

test('every skill in portfolio.js has a complete production usage note', () => {
  assert.ok(skills.length > 0);
  for (const skill of skills) {
    const note = getToolNote(skill.name);
    assert.ok(note, `Expected production note for skill: ${skill.name}`);
    assert.equal(note.name, skill.name);
    assert.ok(note.category.length > 0);
    assert.ok(note.roles.length > 0);
    assert.ok(note.summary.length > 20);
  }
  assert.equal(getToolNote('NonExistentTool'), null);
  assert.equal(Object.keys(TOOL_PRODUCTION_NOTES).length, skills.length);
});
