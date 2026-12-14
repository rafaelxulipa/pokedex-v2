import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { activeCodes, delibirdPhase, DREAM_ISLANDS, LITTER_DROPS, MOSSLAX_BOOSTS, SPECIALTY_DESC } from '../utils/pokopiaExtras';
import type { RoommateData } from '../utils/roommates';

const roommates: RoommateData = JSON.parse(readFileSync('public/pokopia/roommates.json', 'utf-8'));
const recipes: { recipes: { f: string }[] } = JSON.parse(readFileSync('public/pokopia/recipes.json', 'utf-8'));

describe('pokopia extras', () => {
  it('has a drop for every Litter Pokémon', () => {
    expect(roommates.pokemon.filter((p) => p.sp.includes('Litter') && !LITTER_DROPS[p.n]).map((p) => p.n)).toEqual([]);
  });

  it('describes every specialty', () => {
    expect(roommates.pokemon.flatMap((p) => p.sp).filter((s) => !SPECIALTY_DESC[s])).toEqual([]);
  });

  it('has a Mosslax boost for every recipe flavor', () => {
    const known = MOSSLAX_BOOSTS.map((b) => b.flavor);
    expect(recipes.recipes.filter((r) => !known.includes(r.f)).map((r) => r.f)).toEqual([]);
  });

  it('keeps a code through its last day and drops it afterwards', () => {
    const codes = (day: string) => activeCodes(day).map((c) => c.code);
    expect(codes('2027-01-07')).toContain('CELEBRATE30TH');
    expect(codes('2027-01-08')).not.toContain('CELEBRATE30TH');
  });

  it('moves the Delibird event through its parts by date', () => {
    expect(['2026-12-10', '2026-12-11', '2026-12-25', '2026-12-26', '2027-01-10', '2027-01-11'].map(delibirdPhase)).toEqual([
      'before', 'part1', 'part1', 'part2', 'part2', 'ended',
    ]);
  });

  it('gives each legendary to a single island', () => {
    const names = DREAM_ISLANDS.flatMap((i) => (i.legendary ? [i.legendary.name] : []));
    expect(new Set(names).size).toBe(names.length);
  });
});
