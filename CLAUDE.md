# samsung-phones-timeline

Static Astro site: a timeline of every Samsung smartphone announced since 2009 and officially sold in Europe or the US. Developer docs are in [CONTRIBUTING.md](CONTRIBUTING.md); read its "Data" section before editing the datasets.

## Refreshing the data

The owner periodically asks an agent to "refresh the data". That means:

1. Read `DATA_UPDATED_AT` in `src/data/meta.ts`: everything announced after that day is new.
2. Search the web for Samsung smartphones announced since then (Samsung Global Newsroom `news.samsung.com/global`, the UK and US newsrooms, GSMArena news). Never rely on model memory for dates, names or markets: every fact needs a page opened in this session.
3. Add each new phone to `src/data/devices.ts`, keeping the file ordered newest first and following the scope rules in the comment at the top of the file:
   - only phones officially sold in Europe (EU, EEA, UK) or the US; skip China, India, Korea and other regional models;
   - one entry per distinct product, variants (carrier, storage, color, dual-SIM, region) merged;
   - `announcedAt` is the announcement day; write `YYYY-MM` when only the month is known, never a guessed day;
   - `markets` lists only markets with evidence; `url` is Samsung's product page, else GSMArena, else Wikipedia;
   - a new product family needs a new entry in `PRODUCT_LINES` in `src/lib/lines.ts`.
4. Rumors in `src/data/rumors.ts`: move announced phones to `devices.ts` (same id), delete rumors whose window has passed, add new ones with a named source.
5. Bump `DATA_UPDATED_AT` in `src/data/meta.ts` to the current UTC time.
6. Run `npm test`, `npm run format`, `npm run build`. If the year range changed, run `npm run share-images`.
7. Commit as `feat(data): ...` naming the phones added.

Highlights are one plain sentence per locale (English is American English), no `—`/`–` characters, no dates, no superlatives.
