import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { parse } from 'yaml';
import { resolve } from 'path';

/**
 * Integration tests — Verify that our YAML data files parse correctly
 * and contain the required fields defined in the schema.
 * Only the profile must have an entry: experience, education, volunteering and projects can be empty.
 */

const DATA_DIR = resolve(__dirname, '../../src/data');

function loadYaml<T>(filename: string): T {
  const content = readFileSync(resolve(DATA_DIR, filename), 'utf-8');
  return (parse(content) ?? []) as T; // an empty file is no entries
}

describe('Content Collections — Data Validation', () => {
  describe('profile.yaml', () => {
    it('has required fields', () => {
      const data = loadYaml<Record<string, unknown>[]>('profile.yaml');
      expect(data).toBeInstanceOf(Array);
      expect(data.length).toBeGreaterThan(0);

      const profile = data[0];
      expect(profile).toHaveProperty('name');
      expect(profile).toHaveProperty('role');
      expect(profile).toHaveProperty('tagline');
      if ('email' in profile) expect(profile.email).toMatch(/^[^@]+@[^@]+$/);
      if ('github' in profile) expect(profile.github).toMatch(/^https:\/\//);
      if ('linkedin' in profile) expect(profile.linkedin).toMatch(/^https:\/\//);
      expect(profile).toHaveProperty('bio');
      expect(profile).toHaveProperty('skills');
    });
  });

  describe('experience.yaml', () => {
    it('has the required fields in every entry', () => {
      const data = loadYaml<Record<string, unknown>[]>('experience.yaml');
      for (const entry of data) {
        expect(entry).toHaveProperty('id');
        expect(entry).toHaveProperty('role');
        expect(entry).toHaveProperty('company');
        expect(entry).toHaveProperty('startDate');
        expect(entry).toHaveProperty('description');
        expect(entry).toHaveProperty('highlights');
        expect(Array.isArray(entry.highlights)).toBe(true);
      }
    });
  });

  describe('education.yaml', () => {
    it('has the required fields in every entry', () => {
      const data = loadYaml<Record<string, unknown>[]>('education.yaml');
      for (const entry of data) {
        expect(entry).toHaveProperty('id');
        expect(entry).toHaveProperty('institution');
        expect(entry).toHaveProperty('degree');
        expect(entry).toHaveProperty('field');
      }
    });
  });

  describe('volunteering.yaml', () => {
    it('has the required fields in every entry', () => {
      const data = loadYaml<Record<string, unknown>[]>('volunteering.yaml');
      for (const entry of data) {
        expect(entry).toHaveProperty('id');
        expect(entry).toHaveProperty('organization');
        expect(entry).toHaveProperty('role');
        expect(entry).toHaveProperty('startDate');
        expect(entry).toHaveProperty('description');
        expect(entry).toHaveProperty('contributions');
      }
    });
  });

  describe('projects.yaml', () => {
    it('has the required fields in every entry', () => {
      const data = loadYaml<Record<string, unknown>[]>('projects.yaml');
      for (const entry of data) {
        expect(entry).toHaveProperty('id');
        expect(entry).toHaveProperty('title');
        expect(entry).toHaveProperty('description');
        expect(entry).toHaveProperty('tags');
        expect(Array.isArray(entry.tags)).toBe(true);
      }
    });
  });
});
