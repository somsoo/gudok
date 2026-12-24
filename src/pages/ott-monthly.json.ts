import type { APIRoute } from 'astro';
import { SERVICES } from '../lib/data';

// Only fields already displayed in the public monthly rate tables.
export const GET: APIRoute = () => {
  const rows = SERVICES.flatMap(s => {
    if (!['netflix', 'tving', 'wavve'].includes(s.id) || s.price_hidden) return [];
    return s.plans.flatMap(p => {
      const date = p.monthly_checked ?? s.monthly_checked;
      if (!date || !p.price || p.hidden || p.check || !Number.isSafeInteger(p.price)) return [];
      return [{service:s.id, plan:p.name, won:p.price, date}];
    });
  });
  return Response.json(rows);
};
