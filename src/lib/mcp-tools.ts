import type { McpToolDef } from '@mf/core/worker';
import { SCALE_OBJECTS, formatMeters } from '../data/objects';

export const SITE_MCP_QUERIES: string[] = [
  'How big is a Blue Whale compared to a T-Rex?',
  'Compare Eiffel Tower height to RMS Titanic length',
  'Nintendo Switch 2 exact size in millimeters and inches',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'lookup_object_scale',
    title: 'Lookup Verified Object Scale',
    description:
      'Returns verified real-world metric and imperial dimensions, measurement axis, source, and trivia for any object in Size It Up Infinite.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Object name or slug (e.g. "blue whale", "eiffel-tower", "switch 2", "godzilla")',
        },
      },
      required: ['query'],
    },
    handler: async (args) => {
      const q = String(args?.query || '').toLowerCase().trim();
      const match =
        SCALE_OBJECTS.find((o) => o.slug === q || o.name.toLowerCase() === q) ||
        SCALE_OBJECTS.find((o) => o.name.toLowerCase().includes(q) || o.slug.includes(q));
      if (!match) {
        return {
          found: false,
          availableSlugs: SCALE_OBJECTS.map((o) => o.slug),
        };
      }
      return {
        found: true,
        slug: match.slug,
        name: match.name,
        category: match.category,
        axis: match.axis,
        meters: match.meters,
        formatted: formatMeters(match.meters),
        source: match.source,
        fact: match.fact,
        url: `https://sizeitupinfinite.com/objects/${match.slug}/`,
      };
    },
  },
  {
    name: 'compare_two_objects',
    title: 'Compare Scale Ratio Between Two Objects',
    description: 'Computes the exact scale ratio between any two real-world or pop-culture objects in Size It Up Infinite.',
    inputSchema: {
      type: 'object',
      properties: {
        first: { type: 'string', description: 'First object name or slug' },
        second: { type: 'string', description: 'Second object name or slug' },
      },
      required: ['first', 'second'],
    },
    handler: async (args) => {
      const findObj = (val: unknown) => {
        const q = String(val || '').toLowerCase().trim();
        return (
          SCALE_OBJECTS.find((o) => o.slug === q || o.name.toLowerCase() === q) ||
          SCALE_OBJECTS.find((o) => o.name.toLowerCase().includes(q) || o.slug.includes(q))
        );
      };
      const a = findObj(args?.first);
      const b = findObj(args?.second);
      if (!a || !b) {
        return { ok: false, error: 'One or both objects not found', availableSlugs: SCALE_OBJECTS.map((o) => o.slug) };
      }
      return {
        ok: true,
        first: { name: a.name, meters: a.meters, formatted: formatMeters(a.meters), axis: a.axis },
        second: { name: b.name, meters: b.meters, formatted: formatMeters(b.meters), axis: b.axis },
        ratioFirstToSecond: Number((a.meters / b.meters).toFixed(3)),
        ratioSecondToFirst: Number((b.meters / a.meters).toFixed(3)),
        playUrl: `https://sizeitupinfinite.com/?mode=${a.category === 'everyday' ? 'classic' : a.category}#play`,
      };
    },
  },
];
