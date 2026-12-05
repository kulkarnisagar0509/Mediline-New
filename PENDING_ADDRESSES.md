# Pending Addresses (temporarily removed)

> **Status:** Restored on 2026-11-18. The site shows both North Bay and Mississauga again. This file is kept for reference only.

The North Bay office was removed from the site on 2026-11-11. The site now shows only the Mississauga office.
Use this file to put it back later.

## North Bay office

```
Port 1.0
222 Main Street East
North Bay, ON P1B 1B1, Canada
```

Google Maps query: `222 Main Street East, North Bay, ON P1B 1B1, Canada`

## Where it was used (restore in these spots)

1. **src/components/layout/Footer.jsx**: Contact items, above the Mississauga line:
   ```js
   { icon: 'map', text: 'Port 1.0, 222 Main Street East, North Bay, ON P1B 1B1' },
   ```

2. **src/components/sections/CoverageMap.jsx**
   - Subtitle: `North Bay &amp; Mississauga Offices` (now `Mississauga Office`)
   - Address block, before the Mississauga `<p>`:
     ```jsx
     <p>
       Port 1.0<br />
       222 Main Street East<br />
       North Bay, ON P1B 1B1, Canada
     </p>
     ```
   - Map list (put the grid back to `grid gap-6 md:grid-cols-2`):
     ```js
     { name: 'North Bay', q: '222 Main Street East, North Bay, ON P1B 1B1, Canada' },
     ```

3. **src/pages/ContactPage.jsx**
   - Intro text: `visit our North Bay or Mississauga office.` (now `visit our Mississauga office.`)
   - "Visit Us" card: put the wrapper back to
     `mt-3 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-line`
     and add this before the Mississauga `<address>`:
     ```jsx
     <address className="not-italic sm:px-3">
       <p className="text-xs font-semibold tracking-wide text-med-green-dark uppercase">North Bay</p>
       <p className="mt-1 text-[15px] text-body">Port 1.0</p>
       <p className="text-[15px] text-body">222 Main Street East</p>
       <p className="mt-0.5 text-sm text-ink-muted">North Bay, ON P1B 1B1</p>
     </address>
     ```
   - "Our Offices" map list (put the grid back to `mt-6 grid gap-6 md:grid-cols-2`):
     ```js
     { name: 'North Bay', line1: 'Port 1.0, 222 Main Street East', line2: 'North Bay, ON P1B 1B1, Canada', q: '222 Main Street East, North Bay, ON P1B 1B1, Canada' },
     ```
