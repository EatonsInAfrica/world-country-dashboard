# World Country Dashboard

A single-page world map that shows any World Bank World Development Indicators (WDI) statistic by country. It always pulls each country's latest available value.

Open `world-dashboard.html` in a browser. It needs an internet connection; no install or server is required.

**New users: start with [USER-GUIDE.md](USER-GUIDE.md)** (also on the live site as `user-guide.html`, linked from the dashboard), which covers a first map in 5 minutes, everyday tasks, reading the data carefully, worked examples, and what's new.

## Data

- **Source:** World Bank Open Data API, WDI (source 2), about 1,500 statistics, 217 economies. Fetched live on every load.
- **Year: Latest (default):** each country's most recent non-empty year (`mrnev=1`). Years differ by country.
- **Year: a chosen year ("as of"):** each country's most recent value from that year or up to 19 years before it (a 20-year window). The page downloads the full history (1960 to now) for the statistics shown, in the background after the map appears. The Year list offers only years where at least one country has a value, with "reported" (value for that exact year) and "shown" (on the map, including older values) counts for the countries in the current Show selection.
- **Revisions:** values for past years are the World Bank's current figures, which may differ from figures published at the time.
- **Compare two years (One statistic only):** for each country, the value for each chosen year, or its nearest value within ±N years (N = 0–5, default 2; on a tie, the year closer to the middle of the period). Countries without a value near both years are left out and counted in a note. Measures: change per year (change ÷ the years between the two values actually used; the default), absolute change, and % change (only when the earlier value is above 0). These are calculated in the page, not World Bank figures.
- **Combined statistics:** calculated in the page. For each country, the page uses the latest year (within 20 years, ending at the chosen year if there is one) where both statistics have a value. These are not World Bank figures.

## Design decisions

| Decision | Choice | Reason |
|---|---|---|
| Past years | "As of" a chosen year, with a 20-year look-back, not "exact year only" | Matches the Latest rule and the Combine/Advanced year rule; exact-year maps leave large gaps for survey data. The list's "reported" count shows how many countries have that exact year |
| Comparing years | Nearest year within ±2 (adjustable 0–5), change per year by default, two-sided colors around 0 | Exact years only leave large gaps for survey data; dividing by each country's actual gap keeps countries comparable when the nearby years differ |
| Steps scale | 2–12 bands (default 7); breaks by equal counts (quantiles, default), equal ranges, or rounded (width 1, 2, 2.5 or 5 × 10^k, widened until N bands cover the data); equal and rounded ignore the outer 2% when Linear would; a value on a boundary goes to the higher band | Classed maps are easier to read in print and to describe; quantiles suit the very uneven WDI data; the 2% rule matches Linear |
| Two-sided steps | No band straddles the middle value: even N = N/2 bands per side; odd N = gray center band centered on the middle (equal counts: about 1/N of countries, those nearest the middle; a hair's width if they all sit exactly on it); equal counts split each side separately; colors by distance from the middle, symmetric | A band that mixes "below" and "above" would hide the very distinction two-sided colors exist to show |
| Showing old data | Diagonal stripes: solid for latest or 1 year behind, sparse stripes for 2–4 years, dense stripes for 5+ years | Fading lightened colors and was confused with low values (v0.1.0) |
| Color | Single-hue blue, light to dark (dataviz reference palette) by default | Shows magnitude; reversed in dark mode |
| Other color sets | Viridis and Cividis (one-sided); Purple–orange and Teal–brown (two-sided, ColorBrewer PuOr and BrBG) with each arm's shades picked at matched CIELAB lightness (30, 47, 66, 85) | Readable with color-vision differences; matched arms make equal distances from the middle look equally strong, as in Blue–red |
| Custom colors | Hex codes, blended in CIELAB, used exactly as typed in both themes and in exports; warnings, not blocks | Brand colors must stay exact; CIELAB keeps lightness steps even. Warnings: lightness gap < 40 (one-sided) or < 30 from the middle (two-sided), ends closer than 25 (CIE76) under simulated protanopia/deuteranopia, any shade within 8 of the No data gray, grayish middle for opposite hues |
| Color-vision preview | SVG feColorMatrix filters on the map and legend, Machado, Oliveira & Fernandes (2009) matrices at severity 1.0 in linear RGB; grayscale by luminance | Shows the worst case; screen only, so exports and links are never affected |
| Somaliland | Shaded with Somalia | World Bank reports Somalia as one economy |
| Jersey and Guernsey | Shown as the Channel Islands | World Bank reporting unit |
| Taiwan, Western Sahara, Northern Cyprus | No data | Not reported separately by the World Bank |
| Tuvalu, Gibraltar | Table only | No shape in the 1:50m map |

Boundaries are illustrative and do not imply any position on disputed territory.

## Dependencies (pinned versions, loaded from cdn.jsdelivr.net)

- d3@7.9.0, topojson-client@3.1.0
- world-atlas@2.0.2 (Natural Earth 1:50m)
- i18n-iso-countries@7.11.3 (to convert map country codes to World Bank codes)

## Changelog

### v0.8.1 (2026-12-10)
- Settings regrouped into three labeled bands: Data (Year, Compare two years, Show), Colors (Color by, Colors, Color set, Scale, Stripe old data; tinted background) and Checks (Flag outliers, Preview color vision). Conditional settings open in a second row inside their own band (hidden when empty, via CSS `:has`); headings stack above the controls below 720 px
- Year menu widened to 300 px so "reported, shown" counts are not cut off

### v0.8.0 (2026-12-10)
- Scale → Steps with "Steps" (2–12, default 7) and "Breaks" (Equal counts / Equal ranges / Rounded); with Two-sided colors only Steps is offered
- Legend: one equal-width box per band with boundary labels (overlap rule as in v0.7.1), on screen and in exports
- Notes: fewer bands than asked (shared values), empty bands (equal and rounded), more than 9 steps
- Links (`scale=steps`, `steps`, `breaks`), CSV `color_step` column plus "Color steps" and "Step boundaries" rows, image subtitle "Color steps: …"

### v0.7.1 (2026-12-10)
- Legend numbers no longer overlap: the two ends are placed first, then other numbers only where they fit (widths measured, 5 px apart). A skipped number keeps its tick mark; a two-sided middle value is also in the legend title. Applies on screen and in SVG/PNG exports

### v0.7.0 (2026-12-10)
- "Color set" menu: Blue (default, unchanged), Viridis / Purple–orange, Cividis / Teal–brown, and Custom; labels follow One-sided / Two-sided
- Custom colors: Low, High (and Middle for two-sided) as hex codes (3 or 6 digits) with a color picker beside each; invalid codes are flagged and ignored
- Notes for custom colors: small lightness gap, ends alike under simulated red-green color blindness, shades close to the No data gray, grayish middle between opposite hues
- "Preview color vision": protanopia, deuteranopia, tritanopia, grayscale, applied to the map and legend on screen only, with a note while on; simulation strips under the custom boxes
- Links (`colors`, `lo`, `mid`, `hi`), the CSV "Map colors" row and an image footer line (non-default colors) record the colors

### v0.6.0 (2026-12-02)
- "Compare two years" on the One statistic tab: From year / To year, "Nearest within ± years" (0–5, default 2), and Measure (change per year, absolute change, % change)
- Tie rule: the year toward the middle of the period, so a country's gap is never stretched; countries whose nearest values meet or cross are left out
- Stripes mark countries using a nearby year (1–2 or 3–5 years off); the hover box, table and CSV show the years used
- Notes count countries left out and why, warn when gaps differ (for absolute and % change), list countries with an earlier value of 0 or below (% change), explain percentage points for % statistics, and remind that changes can come from new methods or revisions
- Turning comparing on switches to two-sided colors around 0 and greys out Color by: Data year; turning it off restores the earlier color settings. Mapping a Combine or Advanced statistic turns it off with a note
- Links (`cmp`, `tol`, `measure`), CSV columns (both values and years, years apart, all three measures, years moved) and file names (`-2000-to-2020`) record the comparison

### v0.5.2 (2026-12-01)
- "User guide" link in the header opens `user-guide.html` in a new tab. The page is generated from USER-GUIDE.md by `tools/md2html.py`, which stops on any link to a missing heading
- Guide: "Opening it" covers the web address as well as the file

### v0.5.1 (2026-11-30)
- Export file names add the year after shortening the statistic's name, so a long name no longer cuts off "as-of-2015"
- USER-GUIDE.md: "Look at an earlier year" section, plus Year updates to the first-map steps, sharing, CSV notes, reading carefully, the year rule, an idea to try, quick reference, troubleshooting and the Glossary

### v0.5.0 (2026-11-30)
- **Year** selector (Latest, or any year with data) with ◀ ▶ step buttons, on all three tabs. A chosen year means "as of": each country's newest value from that year or up to 19 years before; Combine/Advanced use the same 20-year window ending at that year
- The year list is built from each statistic's full history (downloaded in the background after the map appears), so it offers only years with data, with "reported" and "shown" counts that follow the Show selection
- Data age (stripes, tooltip, table, legend) is measured from the chosen year; the stats line reads "As of" and "With <year> data"
- The year is saved in the link (`year=2015`), shown in the title ("… (as of 2015)") and file names, and stated in the CSV (Year, Year rule, Revisions rows; `years_behind_<year>` column) and the image footer. Reset returns to Latest
- Changing the statistic keeps the chosen year and display settings. The year list switches to "Loading years…" as soon as the new statistic starts loading. If the new statistic has no data as of that year, the year moves to the nearest year with data, with a note saying so (found in testing: 1960 kept after switching from population to births attended, SH.STA.BRTC.ZS)
- World Bank requests give up after 60 s and try the JSONP fallback (45 s), so a stalled connection ends in an error message instead of loading forever
- Tested in headless Chrome with live data: population (2015, step ◀ ▶), poverty $3.00 a day as of 2015 by link (5 countries checked by hand against the raw series, including India falling back to 2011), population ÷ land area as of 2005, the refugee preset as of 2010, CSV and SVG text, Reset

### v0.4.3 (2026-11-28)
- Second cold test (headless Chrome, live data): fixes below
- Scale buttons: removed the group rule that blocked hover (and doubled the fading), so the greyed-out reason now shows
- Two-sided automatic middle value is recomputed from the map on screen until a user, preset, link or saved view sets it (previously it could take the median of the previous map, e.g. population)
- Links save a chosen middle value even when it is 0; older two-sided links without a center keep 0
- Links omit the outlier comparison (outScope) when outliers are off
- Guide fixes: summary-line and stripes examples, country spellings, presets keep earlier statistics, UNRWA recipe needs Missing = 0 on A, Venezuela, health-spending check, Glossary terms

### v0.4.2 (2026-11-28)
- Two-sided colors: the first switch sets the middle value to the median of the countries shown (3 significant figures, with a note), unless a user entry, preset, link or saved view set it
- Automatic two-sided range: colors stay symmetric, but the legend bar (page and exports) stops at the actual lowest and highest values, so no impossible ends; a typed range is shown in full
- Scale buttons greyed out (aria-disabled, with a hover reason) for Two-sided colors and Data year; the "Log/Rank ignored" note is removed

### v0.4.1 (2026-11-28)
- USER-GUIDE.md: user guide (first map, everyday tasks, reading carefully, worked examples, glossary, what's new), revised after a cold walkthrough by a fresh Claude instance
- Search ranks exact name/code matches, then names starting with the query, ahead of topic-only matches (Enter picks the top result)
- Formulas accept typographic − × ÷ ≥ ≤ ≠ and lowercase letters; clear messages for unbalanced brackets, a disallowed character, and "and"/"or"
- Advanced tab notes statistics chosen but unused in the formula or filter (they still remove countries); the "changes not shown yet" message now says whether the edited formula is valid
- Missing = 0 tooltip now matches the rule (no value at all in the 20-year window); CSV "Dashboard view" row says how to reopen the view (the full local file address is left out to avoid exposing folder paths)
- Exported images keep "letter = code" together when the formula wraps

### v0.4.0 (2026-11-28)
- CSV download of the current view: metadata rows (source, year rule, update date, outlier settings, dashboard link), one "A = …" row per statistic, value columns headed by letter and code, and blank-treated-as-0 columns for Advanced views
- Advanced calculation allows up to 12 statistics (A–L); a caution appears above 6
- SVG, PNG (2400 px) and All (.zip) map export with title, formula, legend, source and notes; images always use light colors; the world view is cropped to the land and the zoom is kept
- SVG, PNG and CSV from one export share the same name and date-time; the CSV and image show local time with its UTC offset, e.g. "2026-11-28 11:47 (UTC+2)"
- Reopened links with a region selected zoom to that region

### v0.3.0 (2026-11-27)
- Every display setting is saved in the page address (scale, colors, stripes, outliers, region selection, table sort, zoom); older links still open
- Outlier note gets a "See the list below the map" button; Data year view explains why flags are hidden
- "Show" dropdown limits the map, colors, stats, outliers and table to one World Bank region and zooms to it

### v0.2.3 (2026-11-27)
- "Flag outliers" option: robust z (distance from the median ÷ 1.4826 × MAD), log scale when all values are positive, threshold 3 by default
- Compare with the world or with each country's World Bank region; regions with fewer than 8 countries with data are not assessed and are listed
- Flagged countries outlined on the map, explained on hover, and listed in a sorted table (hover a row to find the country)
- Known limits: settings not saved in links; World Bank regions group North Africa with the Middle East, Afghanistan and Pakistan

### v0.2.2 (2026-11-27)
- Combine tab: once mapped, changing the operation, multiplier or either statistic recalculates immediately
- Combine tab: "Swap A and B" button under the operation
- Advanced tab: "Map it" turns orange ("changes not shown yet") when the builder no longer matches the map

### v0.2.1 (2026-11-26)
- Linear and two-sided color ranges ignore the top and bottom 2% of countries when a few extremes would wash out the rest; outliers drawn in the end colors, labelled ≤ / ≥, and named in a note
- "Switch to Log / Rank" button when a statistic is very uneven (95th percentile more than 8× the median)

### v0.2.0 (2026-11-26)
- "Advanced calculation" tab: up to six statistics (A–F), typed formula, optional filter, presets (share %, log balance, % of, per 1,000, % difference, refugee balance example)
- "Missing = 0" per statistic, applied only when a country has no value at all for that statistic in the 20-year window; filled values starred/italic
- Two-sided (blue–gray–red) colors with a chosen middle value and optional range, on all tabs
- Formula checker accepts only arithmetic on A–F and a fixed list of math functions
- JSONP fallback when the World Bank API omits the CORS header (seen intermittently 2026-11-26)
- Refugee example caveats: Venezuela origin understated (no origin version of "other people in need of international protection"); West Bank and Gaza and Myanmar have no UNHCR hosted figure, treated as 0; Russia hosted figure falls from ~1.23M (2023) to ~10k (2024), likely a reclassification in the source

### v0.1.0 (2026-11-26)
- World map of any WDI statistic, with search, topic browser and suggested starting points
- Stripes for data 2+ years behind the latest year; "Color by data year" view
- Linear, log and rank color scales
- Combine two statistics (÷ × − +) with an optional multiplier; same-year rule per country
- Sortable table including economies too small to see on the map
- Links reopen the same view (statistic or combined formula saved in the page address)
- Header with Browse datasets and Reset
