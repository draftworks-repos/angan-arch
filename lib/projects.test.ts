import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  DEFAULT_FILTERS,
  filterProjects,
  countActiveFilters,
  getProjectBySlug,
  getAdjacentProjects,
} from './projects';

test('returns all 6 projects with default filters', () => {
  const result = filterProjects(PROJECTS, DEFAULT_FILTERS);
  assert.equal(result.length, 6);
  assert.equal(countActiveFilters(DEFAULT_FILTERS), 0);
});

test('filters projects by room, style, and budget combined', () => {
  const living = filterProjects(PROJECTS, {
    ...DEFAULT_FILTERS,
    room: 'Living Room',
  });
  assert.equal(living.length, 2);
  assert.equal(
    countActiveFilters({ ...DEFAULT_FILTERS, room: 'Living Room' }),
    1
  );

  const narrow = filterProjects(PROJECTS, {
    room: 'Bath',
    style: 'Minimal',
    budget: 'Under ₹15L',
  });
  assert.equal(narrow.length, 1);
  assert.equal(narrow[0].slug, 'assagao-bath-suite');
  assert.equal(
    countActiveFilters({
      room: 'Bath',
      style: 'Minimal',
      budget: 'Under ₹15L',
    }),
    3
  );
});

test('returns empty array when no projects match', () => {
  const empty = filterProjects(PROJECTS, {
    room: 'Kitchen',
    style: 'Minimal',
    budget: '₹30L+',
  });
  assert.equal(empty.length, 0);
});

test('looks up project by slug and wraps adjacent navigation', () => {
  const first = getProjectBySlug(PROJECTS[0].slug);
  assert.ok(first);
  assert.equal(first?.title, 'Malabar Hill Residence');

  const adj = getAdjacentProjects(PROJECTS[0].slug);
  assert.equal(adj.prev.slug, PROJECTS[PROJECTS.length - 1].slug);
  assert.equal(adj.next.slug, PROJECTS[1].slug);
});
