# World Country Dashboard: User Guide

*Matches dashboard version 0.8.1 (2026-12-10). See [What's new](#whats-new) at the end, and the [Glossary](#glossary) for unfamiliar terms.*

Questions to keep in mind while using the dashboard:

- **Where is the world different?** Which countries stand out, and in which direction?
- **How sure can I be?** How old are the numbers, and how many countries have them?

The dashboard answers the first question quickly. The second one is up to you. This guide shows you where to look for both.

---

## Part 1. The basics

### What it is

The dashboard is a world map of any of about 1,500 statistics from the World Bank's World Development Indicators (WDI). Examples are population, fertility, literacy, GDP per person, internet use and refugees. Each time it loads, it fetches the latest numbers from the World Bank. Nothing is stored in the file, so you always see the current release. It shows each country's latest figure by default, and you can also look at the world as of an earlier year (see [Look at an earlier year](#look-at-an-earlier-year)) or map how countries changed between two years (see [Compare two years](#compare-two-years)).

### What it isn't

- **It isn't the source.** It is a quick way to look at World Bank data. If a number goes into a report or a decision, look it up at the original source too. The *About this statistic* box (below the map) gives the definition and where the World Bank got the figure.
- **It doesn't show sub-national detail.** Everything is by country. A country average can hide very different regions.
- **Combined numbers are your calculation.** Anything you build on the *Combine two statistics* or *Advanced calculation* tabs is worked out in the page. It is not a World Bank figure, and every export says so.

### Opening it

Open the dashboard's web address in your browser, or double-click the `world-dashboard.html` file if you have a copy. It needs an internet connection, but there is nothing to install.

**User guide** at the top right of the dashboard opens this guide in a new tab, so you can keep the map open beside it.

It opens on *Population, total*. This first map already shows two notes and "≤ / ≥" in the legend, because population is very uneven: a few huge countries and many small ones. Part 3 explains these. For now, carry on.

---

## Part 2. Your first map (5 minutes)

Work through these steps once with the dashboard open beside this guide.

1. **Find a statistic.** Click in the search box under **One statistic** and type a word such as `fertility`. A list appears, with exact name matches first. Each entry shows the statistic's name and, underneath, its **code** (for example `SP.DYN.TFRT.IN`) and topics. Click *Fertility rate, total (births per woman)*.
   - Pressing **Enter** maps the *top* result, so glance at the list first. Many names are similar.
   - Another way is **Browse datasets** (top right). It lists every statistic by topic, plus a row of *Suggested starting points*.

2. **Read the colors.** With the default colors, light blue is low and dark blue is high. The legend under the map gives the numbers. **Light gray means no data**, which is not the same as zero.

3. **Hover over a country.** A box shows the country's value and the year it comes from. On a touch screen, tap instead, or use the table (step 7), which has the same information.
   - Years differ between countries. With **Year** set to *Latest* (the default), each country on this tab shows its most recent value, however old it is.

4. **Check the summary line** just above the map:
   - *Countries shown*, for example *217 of 217* for fertility or *170 of 217* for adult literacy: how many of the World Bank's 217 economies (countries and territories) have a value.
   - *Latest year*: the newest year any country reports.
   - *At latest year*: how many countries are that up to date.
   - *Oldest value shown*: the oldest figure on the map.

   If the oldest value is 10 or more years older than the latest year, the dashboard warns you that the map mixes old and new data.

5. **Look for stripes.** Diagonal stripes mean old data. Fertility has none, because every country reports recent figures. Search for *Literacy rate, adult total* to see them. Sparse stripes mean 2–4 years behind the latest year, and dense stripes mean 5 or more years behind. A striped country's color may no longer be true.

6. **Zoom.** Scroll or pinch to zoom, and drag to move the map. **Reset zoom** brings the whole world back.

7. **Use the table.** Scroll down to the table. It lists every economy, including small islands you can't see on the map.
   - Click a column heading to sort, for example by value to see the top and bottom countries.
   - *Years behind* is how many years older that country's figure is than the latest year.
   - Names follow the World Bank's own spelling, such as *Korea, Rep.*, *Cote d'Ivoire*, *Turkiye*, *Czechia*, *Lao PDR* and *Naoero* (Nauru). The table has no search box, so sort by Country or use your browser's Find (Ctrl+F or ⌘F). Hovering on the map shows a familiar name alongside, such as *Korea, Rep. (South Korea)*.

You have now read a map properly: what it shows, how many countries it covers, and how old the numbers are.

---

## Part 3. Everyday tasks

### Change how the colors work

The settings are below the search box (on the other two tabs, below that tab's own boxes), in three groups:

- **Data** (which numbers): Year, Compare two years and Show.
- **Colors** (how they are drawn, on a tinted background): Color by, Colors, Color set, Scale and Stripe old data.
- **Checks** (before you share): Flag outliers and Preview color vision.

Some settings appear only when they apply, always in a second row inside their own group, below a dashed line: *From year*, *Nearest within ± years* and *Measure* when comparing two years; *Middle value* and *Range ±* with Two-sided colors; *Steps* and *Breaks* with Scale: Steps; the hex boxes with *Color set: Custom*; and *Threshold* and *Compare each country with* with Flag outliers on.

| Setting | Use it when |
|---|---|
| **Color by: Value / Data year** | *Data year* colors each country by how old its number is. Use it to check whether a pattern is real or just old data. |
| **Colors: One-sided / Two-sided** | *One-sided* is light to dark, for "how much". *Two-sided* uses one color below a **middle value**, gray at the middle and another color above (blue and red unless you change the color set), for questions with a natural midpoint such as 0 growth or 50%. See below. |
| **Color set** | Which colors to use: *Blue* (the default), two other ready-made sets, or *Custom* for your own colors, such as an organization's colors. See [Choose the colors](#choose-the-colors). |
| **Preview color vision** | Shows the map as it may look to someone with color blindness. On screen only. See [Check colors for color blindness](#check-colors-for-color-blindness). |
| **Scale: Linear / Log / Rank / Steps** | *Linear* is the default. *Log* helps when a few huge countries make everyone else look the same, as with population or GDP. *Rank* colors by position (1st, 2nd, …) and ignores the size of the gaps. *Steps* groups countries into a set number of color bands; see [Group countries into steps](#group-countries-into-steps). When a statistic is very uneven, a note offers **Switch to Rank**, and **Switch to Log** too if every value is above zero. **With Two-sided colors, only Steps can be chosen; with Color by: Data year, no Scale button applies**, because those use their own scale. Hover over a greyed-out button to see why. |
| **Stripe old data: On / Off** | Leave it on. Turn it off only for a cleaner picture once you have checked the data years. |

**Using Two-sided colors:**

- **Check the Middle value.** Until you set one, it is the **median** of the countries shown, recalculated for each map, and a note says so. That splits the map into the top and bottom halves. For a real dividing line, such as 0 growth, 50%, or a target, type it in, and it then stays. A preset or a link keeps its own middle value.
- **Range ±** sets how far the colors stretch from the middle. Left blank, the dashboard chooses it. The colors are equally strong at equal distances on both sides, but the legend stops at the lowest and highest actual values. So the bar can be shorter on one side, and its end color lighter, when the data doesn't reach that far. A range you type is shown in full.
- With Two-sided colors, **no data is shown as white with a thin outline** instead of gray, because gray is the middle color.
- The middle value you set is remembered, hidden, if you switch back to One-sided.

**Notes you may see above the map:**

- **"≤" or "≥" in the legend:** if a few extreme countries would wash out the colors for everyone else, the color range ignores the top and bottom 2%. Those countries are drawn in the end colors, and a note names them.
- **On the Log scale,** countries with zero or negative values can't be placed, so they are drawn gray, the same as no data. A note says how many there are. Switch to Linear or Rank to see them.

### Group countries into steps

**Scale → Steps** colors countries in a set number of bands instead of a smooth fade, so each country is clearly in one band. It's useful for slides and print, and when readers need to say which group a country is in.

- **Steps:** how many bands, from 2 to 12. The default is 7. Beyond about 9, neighboring shades become hard to tell apart, and a note says so.
- **Breaks:** how the band boundaries are chosen.

| Breaks | What it does | Use it when |
|---|---|---|
| **Equal counts** (default) | Each band holds about the same number of countries (quantiles). | The data is uneven, as with population or GDP. Every band gets used, but the bands can cover very different spans of values. |
| **Equal ranges** | Each band covers the same span of values. | The numbers themselves matter more than the ranking, and the data is fairly even. With uneven data, most countries land in one or two bands, and a note counts the empty ones. |
| **Rounded** | Equal ranges, with boundaries at tidy numbers such as 0, 50M, 100M. | You want a legend that is easy to read aloud or quote. The top band may extend beyond the highest value. |

The legend changes to one box per band, with the boundaries labeled. A country exactly on a boundary goes into the higher band. As with *Linear*, Equal ranges and Rounded ignore the top and bottom 2% when a few extreme countries would squash everyone else into one band; the end labels then show "≤" or "≥". With Two-sided colors they span the **Range ±** instead (automatic unless you type one).

**With Two-sided colors**, no band straddles the middle value:

- **An even number of steps** puts half the bands below the middle and half above.
- **An odd number** adds a gray center band, centered on the middle value. With Equal counts, it holds about one band's share of the countries, those nearest the middle.
- Bands grow stronger with distance from the middle, equally on both sides. With Equal counts, each side is split into equal-sized groups separately, so a side with few countries has narrow bands, and one with very few distinct values may stop short of the end color.

**If many countries share the same value** (for example, many zeros), Equal counts may make fewer bands than you asked for. A note says how many it could make.

The CSV gets a **color_step** column naming each country's band (for example `3 of 7: 1.2M to 5M`), plus *Color steps* and *Step boundaries* rows at the top. Images say *Color steps: 7 steps, equal counts* under the title.

### Choose the colors

**Color set** offers three ready-made sets and *Custom*. Its labels change with **Colors: One-sided / Two-sided**:

| Color set | One-sided (low → high) | Two-sided (below ← middle → above) |
|---|---|---|
| **Blue (default)** | Light blue → dark blue | Blue ← gray → red |
| **Viridis** | Yellow → green → purple | Purple ← gray → orange |
| **Cividis** | Yellow → gray-blue → dark blue | Teal ← gray → brown |

All three are chosen to stay readable for people with color blindness: each runs clearly from light to dark, and the two sides of a two-sided map stay distinct. Teal–brown is the gentlest of the three; for the strongest contrast on a two-sided map, use Blue–red or Purple–orange.

**To use your own colors** (for example, an organization's colors):

1. Choose **Color set → Custom…**. The boxes start with the colors of the set you were using.
2. Type a **hex code** in each box, such as `#1f77b4` (the `#` is optional; short codes like `#fe9` work too). Or click the small square beside a box to pick a color.
   - One-sided colors use **Low** and **High**. Two-sided colors also use **Middle**.
   - A box turns red while the code is incomplete or not valid. The map keeps the last valid color until you finish typing.
3. The map fades evenly between your colors.

**Notes you may see with custom colors:**

- **"The low and high colors differ by only … in lightness":** people with color blindness tell shades apart mostly by light versus dark. Two colors of similar lightness, such as a medium red and a medium green, can make the map look flat to them. Make one end clearly lighter.
- **"… may look alike to people with red-green color blindness":** on a two-sided map, the two sides could be mistaken for each other. Make one end lighter than the other, or choose different colors.
- **"… close in lightness to the middle color":** values near the middle and far from it may look alike.
- **"Part of the color range is close to the gray used for No data":** some countries may look as if they have no data.
- **"Near-opposite hues … the middle of the range is grayish":** with two very different colors, such as yellow and navy, the middle shades turn gray-brown. That keeps the steps even. If you'd rather avoid it, use two shades of one color, or a ready-made set.

These notes are warnings, not rules: the map still uses your colors.

Your colors are saved in the link and listed in the CSV and at the bottom of downloaded images. Images use your colors exactly as typed, even when your screen is in dark mode. (The ready-made sets switch to darker versions on a dark screen; images always use the light versions.)

### Check colors for color blindness

**Preview color vision** shows the map and legend as they may look to someone with:

- **Red-blind** (protanopia) or **Green-blind** (deuteranopia) vision. These are the common forms of color blindness.
- **Blue-blind** (tritanopia) vision, which is rare.
- **No color** (grayscale). This shows only light and dark, which is what most color-blind readers rely on.

With *Custom*, a row of small strips under the hex boxes shows your colors the same ways, so you can check them before looking at the whole map.

**What the preview can and can't tell you:**

- **It's a simulation of the strongest form** of each type (Machado, Oliveira & Fernandes, 2009). Most people with color blindness see somewhat more color than this, so the preview errs on the cautious side.
- **It's on this screen only.** Downloads and links always use the normal colors, so you can't send a gray map by mistake. A note above the map reminds you while the preview is on.
- **Screens and people vary.** If a map matters, ask a color-blind colleague to look at it.

### Look at an earlier year

The **Year** control is the first setting in the **Data** group, under the search box. It starts on **Latest**.

1. **Wait a moment after the map appears.** The dashboard then downloads the statistic's full history (from 1960) in the background. Until it arrives, the list reads *Loading years…*.
2. **Open the Year list and pick a year.** The list offers only years with data for this statistic, newest first. Each entry has two counts, for example `2015 · 87 reported, 165 shown`:
   - *reported*: countries with a value for that exact year.
   - *shown*: countries on the map, including those using an older value (see the rule below).
   - The counts follow **Show**, so with a region selected they count that region only.
3. **Step with ◀ and ▶** to move one year earlier or later. ▶ from the newest year goes back to *Latest*.

**The "as of" rule.** A chosen year means "as of that year". Each country shows its newest value from that year or **up to 19 years before it**. For 2015, that is 1996–2015. A country with nothing in those 20 years is left out. Combine and Advanced use the same 20-year window, ending at the chosen year.

*Example (as checked in November 2026):* *Poverty headcount ratio at $3.00 a day* as of 2015 shows 165 countries, but only 87 have a 2015 figure. India's value is from 2011.

**What changes on the page:**
- The title ends in *(as of 2015)*.
- The summary line reads **As of** instead of *Latest year*, and **With 2015 data** instead of *At latest year*.
- Stripes, the hover box and the table's *Years behind* count back from the chosen year.

**Changing the statistic keeps the year.** This lets you look at several statistics for the same year. If the new statistic has no data as of that year, the dashboard **moves to the nearest year that has data and says so in a note**. For example, going from population as of 1960 to *Births attended by skilled health staff* moves to 1980, when only 1 country reports it. Check the counts before reading anything into a map like that.

**Latest and the newest year in the list can differ.** *Latest* has no age limit, but a chosen year looks back only 20 years. So for statistics with old figures, such as poverty or literacy, *Latest* can show more countries than the newest year in the list.

**Past figures are today's version.** A 2015 value is the World Bank's **current** figure for 2015. The World Bank revises past figures as better data arrives, especially for population and GDP, so it may not match a report written in 2015. Exports with a chosen year say this.

**Reset** returns the Year to *Latest*.

### Compare two years

**Compare two years** maps how much each country changed between two years, for example fertility from 1990 to 2024. It works on the **One statistic** tab only.

1. **Map a statistic and wait for the Year list to load.** Until then, *On* is greyed out.
2. **Set Compare two years to On.** Three more settings appear, and **Year** becomes **To year** (the later year). The dashboard picks a starting pair, which you can change:
   - *To year*: the newest year that nearly as many countries report as the best-covered year. A new year that only a few countries have reported yet is skipped.
   - *From year*: the year closest to 20 years before it.
3. **Pick the years.** Use **To year** (or ◀ ▶) for the later year and **From year** for the earlier one. *From year* lists only years before *To year*, with how many countries report each one. If you move *To year* to or before *From year*, *From year* moves back to about 20 years earlier.
4. **Choose a Measure:**
   - **Change per year** (the default): the change divided by the years between the two values actually used. Use this to compare countries, because the gap can differ between countries (see the next point).
   - **Absolute change**: later value minus earlier value, in the statistic's own units. For a percentage statistic, such as literacy, this is the change in **percentage points**.
   - **% change**: the change as a percentage of the earlier value. It can't be worked out when the earlier value is 0 or negative, so those countries are left out and named in a note.

**Nearest within ± years (default 2).** Many statistics aren't reported every year. If a country has no value for a chosen year, the dashboard uses its nearest value up to this many years away. Set it to **0** for exact years only, or up to **5** for sparse survey data.
- On a tie (one year before and one after), it takes the year **closer to the middle** of the period, so a country's gap is never stretched.
- Countries with no value close enough to either year are left out. The note above the map counts them, and hovering over a gray country says which year is missing.
- **Stripes now mean "nearby year used"**: sparse stripes for 1–2 years off, dense for 3–5. Countries without stripes have exact values for both years. The hover box and the table show the years actually used, and the table marks nearby years with \*.

*Example (as checked in December 2026):* *Literacy rate, adult total*, from 2000 to 2020, ±2. 69 countries are shown, but only 11 have values for both exact years. India uses 2001 (61.0%) and 2020 (75.5%): +14.5 percentage points over 19 years, or +0.76 a year. Tanzania uses 2002 and 2020, so it is striped. Kenya is left out because its only value since 1996 is from 2000, with nothing near 2020. 101 countries with some literacy data have no value near one or both years.

**What changes on the page:**
- **Colors switch to two-sided, centered on 0:** with the default colors, blue fell, red rose, gray about the same. You can still change them. When you turn comparing off, your earlier color settings come back.
- **Color by: Data year is greyed out,** because the stripes now show which years were used.
- The title names the measure and the years, for example *…: change per year, 2000–2020*.
- The summary line shows how many countries have exact years at both ends, and the range of gaps (*Years apart*).
- The table shows both values and years, the gap, and all three measures. Click a heading to sort.
- **Flag outliers** works on the change, not on the values themselves.
- Links, the CSV and the images record the two years, the ± setting and the measure. File names end in, for example, `…-2000-to-2020_….csv`.

**Read changes with care.**
- **A change can be an artifact.** A new census, a new survey or a change in method can move a figure that didn't really move. Check the largest changes against *About this statistic* and the original source before reading much into them.
- **Past figures are today's version.** Both values are the World Bank's current figures, which may have been revised since they were first published.
- **Modeled statistics change smoothly.** Statistics such as fertility and population are largely modeled estimates with a value for every year, so they show tidy trends. Survey-based statistics such as literacy and poverty have big gaps and fewer countries. Compare the *exact years* count with *Countries shown*.
- **% change of a percentage is relative.** Literacy going from 40% to 60% shows as +50%, not +20. The dashboard notes this for percentage statistics. Use *Absolute change* for percentage points.
- **% change misbehaves near zero.** A small earlier value makes the percentage huge. US GDP growth went from 2.97% in 2018 to −2.08% in 2020, which shows as a −170% change. For growth rates and balances, use *Absolute change* or *Change per year*.

**Turn it off** with **Compare two years → Off**. The Year stays on the later year. Mapping a statistic on the **Combine** or **Advanced** tab also turns it off, with a note.

### Look at one region

Under **Show**, pick one of the World Bank's regions.

The map zooms to that region. Colors, outliers and the table then use only those countries, and the rest of the world is drawn pale. Choose *All countries* to go back.

### Find the unusual countries

Set **Flag outliers** to **On**. Countries that are unusually far from the typical value get a heavy outline on the map. A **See the list below the map** button takes you to the sorted list.

- **Threshold (robust z):** 3 is a sensible default. Lower numbers flag more countries. See *robust z* in the Glossary.
- **Compare each country with:**
  - *World* compares with all the countries shown. If you picked a region under **Show**, that means that region only.
  - *Its region* compares each country with its own World Bank region. A region needs at least 8 countries with data to be checked; smaller regions are listed as not checked.
- **If every value is above zero, distances are measured on a log scale,** and the note says so. This suits statistics where a doubling matters more than a fixed gap. It can also flag many low values on statistics bunched near a ceiling. Adult literacy, for example, flags about 38 countries, all low.

"Unusual" means far from the median, measured in a way that a few extremes can't distort. It is a starting point for questions, not a verdict that something is wrong.

### Share a view

Every setting is saved in the address bar of your browser, including the statistic, year, colors (color set, custom colors and steps), region, sort, outlier settings and zoom. **Preview color vision is not saved**, so the person you send it to sees normal colors. **Copy the whole address and send it.** Whoever opens it sees exactly the same map, with the World Bank's figures as they stand that day. A link with *Latest* shows the newest figures, which may be for a later year than when you shared it. A link with a chosen year stays on that year.

**Reset** (top right) clears everything back to the default map.

### Download

The buttons are on the *Now showing* line, just above the map title.

| Button | What you get |
|---|---|
| **⬇ CSV** | The data for the countries shown. It opens in Excel. See the notes below. |
| **⬇ SVG** | The map as a vector image with title, legend and source. It stays sharp at any size, but files can be large (2 MB or more). |
| **⬇ PNG** | The same picture as a 2,400-pixel image. It is usually the better choice for slides and documents. |
| **⬇ All (.zip)** | All three together, with matching names and times. |

Images always use light colors, even if your computer is in dark mode, and custom colors exactly as typed. They show the region and zoom you chose. **Preview color vision** never affects them.

**Notes on the CSV:**

- **The top rows describe the data:** the statistic, source, **Year** (*Latest* or *As of 2015*), year rule, download date, **Map colors** and the *Dashboard view*. With a chosen year, a *Revisions* row notes that past figures are the World Bank's current versions.
- **The *years_behind* column** is named for what it counts from: `years_behind_latest`, or for example `years_behind_2015` with a chosen year.
- **File names include the year** when one is chosen, for example `…-as-of-2015_2026-11-30_1003.csv`.
- **The *Dashboard view* row is only the end of the address.** To reopen that view, open the dashboard, then paste this text after `world-dashboard.html` in the address bar.
- **Values keep their full decimals** as the World Bank supplies them (for example 37.2700004577637). Use Excel's number formatting to round them for display.
- **The *Units* row is blank** when the World Bank doesn't give a unit. Check *About this statistic*.

---

## Part 4. Reading carefully

Before you draw a conclusion from a map, check these:

1. **Coverage.** How many countries have data? If fewer than half do, the dashboard warns *Sparse coverage*. Gray countries are unknown, not zero.
2. **Age.** Are there stripes? Switch **Color by** to *Data year* for a moment. If the countries that stand out are also the ones with old data, be careful.
   - On *One statistic* with Year set to *Latest*, there is **no age limit**. Some literacy figures go back to the 1970s. With a chosen year, the limit is 20 years.
3. **Definition.** Open *About this statistic*. Is it a share of the whole population or of adults? Current or constant dollars? Is it estimated or modeled?
4. **Reporting units.** The World Bank reports some places differently from what you might expect. Somaliland is included in Somalia, Jersey and Guernsey are combined as the *Channel Islands*, and Taiwan, Western Sahara and Northern Cyprus have no data. Very small places such as Tuvalu and Gibraltar appear only in the table.
5. **Past years.** With a chosen year, compare *reported* with *shown* in the Year list. A big gap means most countries show older values. Also remember that past figures are the World Bank's current, revised versions.
6. **Scale.** *Log*, *Rank* and *Steps* change how big differences look. With **Steps: Equal counts**, every band holds the same number of countries, even when the values in one band differ hugely and two neighboring bands barely differ. Read the band boundaries in the legend before saying how far apart two countries are.
6. **Alternative explanations.** A striking pattern may have a dull cause, such as a change in method, a census year, or migrant workers counted as residents (see Example A below).

A useful habit is to ask what data would change your conclusion. If one country, one old year or one definition is doing all the work, say so.

---

## Part 5. Advanced: combining statistics

### Combine two statistics (the simple way)

Use the **Combine two statistics** tab for one statistic divided by, multiplied by, minus or plus another.

1. Search for **Statistic A** and **Statistic B**. As before, check the name and code before you click.
2. Choose the **Operation** (÷ × − +).
3. Optionally choose **Then multiply by**, for example 100 for a percentage or 1,000 for "per thousand".
4. Click **Map it**. After that, changing anything redraws the map straight away. **⇄ Swap A and B** flips them.

*Try it:*
- A = *Refugees under the mandate of the UNHCR by country or territory of asylum* (`SM.POP.RHCR.EA`)
- Operation: ÷
- B = *Population, total* (`SP.POP.TOTL`)
- Then multiply by: 1,000

This gives UNHCR refugees hosted per 1,000 residents. Lebanon comes out highest. The figure counts only refugees under UNHCR. It leaves out the Palestine refugees served by UNRWA, which are a large group in Jordan, Lebanon, Syria and the West Bank and Gaza. To include them, see the Advanced version after the presets.

**The year rule.** For each country, the dashboard uses the latest year where both statistics have a value, looking back over the 20 most recent years in the World Bank's data (or the 20 years ending at the chosen **Year**). A country's A and B always come from the same year. Countries with no shared year are left out.

### Advanced calculation (several statistics and your own formula)

The **Advanced calculation** tab allows up to 12 statistics (letters A–L) and a formula you type.

1. **Start from a preset** if one fits (see the table below). A preset fills in the formula and color settings. Most presets then need you to choose the statistics; the refugee example fills those in too. **A preset doesn't remove statistics already chosen.** If you switch from the refugee example to *Share*, A–E stay; remove the ones the new formula doesn't use (the message under the formula lists them).
2. Search for each statistic. **+ Add statistic** adds another letter, and **✕** removes one.
3. Write the **Formula** using capital letters, for example `100 * A / (A + B)`.
   - Operators: `+ - * / ^` and brackets.
   - Functions: `log10() ln() log2() sqrt() abs() exp() round() min(A, B) max(A, B)`.
4. Optional extras:
   - **Only show countries where…** is a filter, such as `A + B >= 1000`.
     - Comparisons: `>=  <=  >  <  ==` (equals) and `!=` (not equal).
     - Combine conditions with `&&` (and) and `||` (or), for example `A > 0 && B > 0`. A single `=` doesn't work, and nor do the words *and* and *or*.
   - **Name**, **Units label**, **Low-end label** and **High-end label** appear in the legend and in exports.
5. The message under the formula says whether it is valid, or exactly what's wrong (for example a missing bracket).
6. Click **Map it**. If you change something afterwards, the button turns amber and reads **Map it — changes not shown yet** until you click it again.

**Things to know:**

- **Missing = 0** (a tick box on each statistic). Normally a country with no value is left out. Tick this only when "no value" genuinely means "none". For example, UNRWA serves Palestine refugees only in the Middle East, so a blank elsewhere really is zero. It applies only when a country has no value at all for that statistic in the 20-year window (the 20 most recent years, or the 20 years ending at the chosen **Year**). Filled zeros are shown in *italics* in the table.
- **More statistics means fewer countries.** Each country needs one year where every statistic has a value. Above 6 statistics, the dashboard shows a caution, because you will often lose countries or fall back to older years.
- **Every statistic should be in the formula or filter.** An unused one still removes countries that lack it, and the message under the formula warns you.
- **More detail** is in **Formula help** at the bottom of the tab. Click it to open.

### The presets

| Preset (as named in the list) | Formula | Use for |
|---|---|---|
| Share: A as % of (A + B) | `100 * A / (A + B)` | Which of two groups is bigger. 50% = equal. |
| Balance: log10((A + 1) ÷ (B + 1)) | `log10((A + 1) / (B + 1))` | The same question when the numbers vary hugely. 0 = equal, 1 = ten times bigger, −1 = ten times smaller. The +1 stops a zero from breaking the calculation. |
| A as % of B | `100 * A / B` | A share of a total. |
| A per 1,000 of B | `1000 * A / B` | Rates per population. |
| % difference: (A − B) ÷ B × 100 | `100 * (A - B) / B` | How far A is above or below B. |
| Example: refugee balance as % produced… | see Example B | A worked example. |

**Refugees hosted per 1,000, including UNRWA (an Advanced version of the *Try it* above):**

- A = `SM.POP.RHCR.EA` (UNHCR refugees hosted), with **Missing = 0** ticked
- B = `SM.POP.RRWA.EA` (UNRWA refugees hosted), with **Missing = 0** ticked
- C = `SP.POP.TOTL` (population)
- Formula: `1000 * (A + B) / C`

Jordan and Lebanon now rise sharply. Ticking *Missing = 0* on A matters: the West Bank and Gaza has no UNHCR figure, and without it the territory drops off the map.

---

## Part 6. Worked examples

These were built while developing the dashboard. Each one includes what to watch out for.

### Example A: Young or old? Children under 5 vs people aged 65+

**Question:** In each country, are there more small children or more older people?

**Why it needs six statistics:** WDI gives the share aged 0–4 and the share aged 65+ **separately for women and men**, each as a % of that sex. To get a figure for the whole population, weight each by how much of the population is female or male.

| Letter | Statistic | Code |
|---|---|---|
| A | Population ages 00–04, female (% of female population) | SP.POP.0004.FE.5Y |
| B | Population ages 65 and above, female (% of female population) | SP.POP.65UP.FE.ZS |
| C | Population, female (% of total population) | SP.POP.TOTL.FE.ZS |
| D | Population ages 00–04, male (% of male population) | SP.POP.0004.MA.5Y |
| E | Population ages 65 and above, male (% of male population) | SP.POP.65UP.MA.ZS |
| F | Population, male (% of total population) | SP.POP.TOTL.MA.ZS |

- **Formula:** `100 * (A*C + D*F) / (A*C + D*F + B*C + E*F)`
- **Settings:** Two-sided colors, middle value 50. Units `% aged 0–4`, low-end label `More aged 65+`, high-end label `More aged 0–4`.

**Reading it:**
- Blue countries have more people aged 65+ than children under 5 (Japan is about 10%). Red countries have more children (Chad and the Central African Republic are about 90%).
- **Caution:** the Gulf states (Qatar, UAE, Kuwait, Oman, Saudi Arabia, Bahrain) look "young". That is mainly because many working-age migrant workers live there and few retire there, not because of high birth rates. The skew shows in C and F: men are 60–70% of the population.

### Example B: Refugee balance (the preset)

**Question:** Is a country mainly a place refugees come *from*, or one that *hosts* them?

- **Choose:** *Example: refugee balance as % produced…* from the preset list. It fills in everything:
  - A = UNHCR refugees by origin
  - B = UNRWA refugees by origin
  - C = UNHCR refugees hosted
  - D = UNRWA refugees hosted
  - E = other people in need of international protection, hosted
- **Formula:** `100 * (A + B) / (A + B + C + D + E)`
- **Filter:** at least 1,000 people in total, because tiny numbers give unstable percentages.
- **Reading:** above 50% (red) produces more refugees than it hosts. Below 50% (blue) hosts more.

**Known gaps (as checked in November 2026):**
- WDI has no *origin* version of "other people in need of international protection". Countries whose displaced people are mostly counted that way, notably **Venezuela**, look like smaller producers than they are. Venezuela's share still comes out high (about 97%), so the map hides this: the gap is in the counts behind the percentage, which you can see in the table's A–E columns.
- **West Bank and Gaza** and **Myanmar** have no UNHCR hosted figure, so B–E use *Missing = 0* to keep them on the map.
- **Russia's** hosted figure falls from about 1.23 million (2023) to about 10,000 (2024). This is most likely a change in how they were counted, not people leaving.

### Example C: Ideas to try

- *Access to electricity (% of population)* as One statistic, then **Flag outliers → Its region**: who is behind or ahead of their neighbors?
- *GDP per capita, PPP (current international $)* on **Log** scale vs **Linear**: see how the scale changes the story.
- *Under-5 mortality rate* as of 2000, then step forward with **▶** to *Latest*: watch how each region changes. Check the *reported* counts as you go.
- *Life expectancy at birth, total* with **Compare two years** from 2000 to the newest well-reported year: where did it rise most, and did it fall anywhere? Check the largest changes against the source before reading much into them.
- **Check your own formula:** *Current health expenditure per capita (current US$)* ÷ *GDP per capita (current US$)* × 100 (Combine two). The World Bank also publishes this directly as *Current health expenditure (% of GDP)*. Map both. For most countries they match within a fraction of a point. A few differ much more (in November 2026, Yemen 22.7% vs 9.7% and Turkmenistan 11.0% vs 5.5%), probably because the published figure uses different GDP or population estimates or years. If most countries don't roughly match, something in your formula or your choice of statistics is off. This is a good habit before trusting any combined statistic.

---

## Part 7. Quick reference

| I want to… | Do this |
|---|---|
| Find a statistic | Search box (check the name and code before clicking), or **Browse datasets** |
| See an earlier year | **Year** → pick a year, or step with ◀ ▶ |
| See how countries changed between two years | **Compare two years → On**, then pick **From year** and **To year** |
| See how old the data is | **Color by → Data year**, or look for stripes |
| Compare countries fairly when sizes differ hugely | **Scale → Log** or **Rank** (One-sided colors only) |
| Show above/below a target | **Colors → Two-sided**, then set **Middle value** |
| Group countries into a few clear bands | **Scale → Steps**, then set **Steps** and **Breaks** |
| Use my organization's colors | **Color set → Custom…**, then type the hex codes |
| Check the map works for color-blind readers | **Preview color vision** → each option in turn |
| Focus on one region | **Show** |
| Find unusual countries | **Flag outliers → On** |
| Share exactly what I see | Copy the whole browser address |
| Put the map in a slide | **⬇ PNG** |
| Get the numbers | **⬇ CSV**, or sort the table |
| Start over | **Reset** |

**If the map won't load:** check your internet connection. The World Bank sometimes limits or blocks requests for a few minutes, and the map server is occasionally down. A stalled request gives up after about a minute (two at most) and shows an error. Wait a few minutes and reload. If the Year list says *Years could not be loaded*, *Latest* still works; pick the statistic again to retry.

---

## Glossary

- **As of (a year):** with a year chosen, each country's newest value from that year or up to 19 years before it.
- **Change per year:** with **Compare two years**, the change between the two values divided by the years between them. It keeps countries comparable when their values come from slightly different years.
- **Color blindness (color-vision difference):** difficulty telling some colors apart, most often red from green. It is much more common in men than in women, and is common enough that some readers of any widely shared map will have it.
- **CSV:** a plain table file (comma-separated values) that opens in Excel or Google Sheets.
- **Current vs constant dollars:** *current* dollars are each year's prices; *constant* dollars remove inflation so years can be compared.
- **Economy:** the World Bank's word for a country or territory it reports on. There are 217, including territories such as Puerto Rico and Greenland.
- **Filled zeros:** values the dashboard set to 0 because *Missing = 0* is ticked and the country had no value at all. Shown in *italics*.
- **Hex code:** a color written as `#` and six characters (0–9, a–f), such as `#1f77b4`: two each for red, green and blue. Design tools and brand guides list colors this way.
- **Latest year / years behind:** *latest year* is the newest year any country reports for this statistic. *Years behind* is how much older a country's figure is than the latest year, or than the chosen year.
- **ln, log10:** formula functions for the natural logarithm and the base-10 logarithm. log10(100) = 2. Both need values above zero.
- **Log scale:** colors spaced by multiples (1, 10, 100, 1,000) instead of equal steps, so huge and small countries both show detail.
- **Median:** the middle value when countries are sorted. Half are above and half below.
- **Other people in need of international protection:** a UNHCR category for people outside their country who need protection but are not counted as refugees or asylum seekers, many of them Venezuelans.
- **Percentage points:** the difference between two percentages. Literacy rising from 40% to 60% is +20 percentage points, but a +50% change.
- **PPP (purchasing power parity), current international $:** money adjusted for what it buys in each country, so living standards can be compared.
- **Preset:** a ready-made formula and color setting in the Advanced tab.
- **Quantile:** a value that splits countries into equal-sized groups when sorted. The median is the 2-group quantile. *Equal counts* steps use quantiles as band boundaries.
- **Rank scale:** colors by position in the sorted list (lowest to highest) and ignores the size of the gaps.
- **Reported / shown (Year list):** *reported* is how many countries have a value for that exact year; *shown* is how many appear on the map, including older values within 20 years.
- **Robust z:** how far a country is from the median, measured in "typical distances". The typical distance is based on the **MAD** (median absolute deviation: the median of how far each country is from the median), scaled by 1.4826 so it is comparable to a standard deviation. Unlike an average, a few extreme countries can't stretch it.
- **Steps (stepped or classed colors):** colors in a fixed number of bands, each country taking its band's color, instead of a smooth fade.
- **SVG:** a vector image. It stays sharp at any size and can be edited in PowerPoint, Illustrator or Inkscape.
- **UNHCR:** the UN Refugee Agency, which counts most refugees worldwide.
- **UNRWA:** the UN agency for Palestine refugees, which operates only in Jordan, Lebanon, Syria and the West Bank and Gaza.
- **WDI:** World Development Indicators, the World Bank's main collection of country statistics.

---

## What's new

The newest version is first.

**0.8.1 (2026-12-10)**
- Settings are now in three labeled groups: **Data**, **Colors** (tinted) and **Checks**. Settings that appear only when needed open in a second row inside their own group, so the rest stays in place.
- Guide: [Change how the colors work](#change-how-the-colors-work) describes the groups. The guide was also brought up to date: version line, default-color wording, what links save, and a *Scale* check in [Reading carefully](#part-4-reading-carefully).

**0.8.0 (2026-12-10)**
- **Scale → Steps:** color countries in 2 to 12 bands (default 7), with boundaries by equal counts, equal ranges or rounded numbers. It works with One-sided and Two-sided colors; two-sided bands never straddle the middle value.
- The CSV gets a **color_step** column, and images and the CSV record the step settings.
- Guide: [Group countries into steps](#group-countries-into-steps), plus a quick-reference row and two Glossary entries.

**0.7.1 (2026-12-10)**
- Legend numbers no longer overlap, on screen or in images. Where two would collide, one is left out; its tick mark stays.

**0.7.0 (2026-12-10)**
- **Color set:** two more ready-made color sets chosen for color-blind readers (Viridis and Cividis, with matching two-sided versions), plus **Custom** colors typed as hex codes.
- **Preview color vision:** see the map as it may look with red-blind, green-blind or blue-blind vision, or in grayscale. On screen only.
- Notes warn when custom colors may be hard to tell apart, including for people with color blindness.
- Guide: [Choose the colors](#choose-the-colors) and [Check colors for color blindness](#check-colors-for-color-blindness), plus quick-reference rows and two Glossary entries.

**0.6.0 (2026-12-02)**
- **Compare two years** (One statistic tab): map the change between two years as change per year, absolute change or % change. A country with no value for a chosen year uses its nearest year within ± a set number of years (default 2), and stripes mark where that happened.
- Guide: [Compare two years](#compare-two-years), plus a quick-reference row, an idea to try and two Glossary entries.

**0.5.2 (2026-12-01)**
- **User guide** link at the top right of the dashboard opens this guide as a web page, in a new tab.
- Guide: [Opening it](#opening-it) covers the web address as well as the file.

**0.5.1 (2026-11-30)**
- File names always include the year, even for statistics with long names.
- Guide: [Look at an earlier year](#look-at-an-earlier-year), and Year notes throughout.

**0.5.0 (2026-11-30)**
- **Year** control: look at the world **as of** any year with data, or step through years with ◀ ▶. It works on all three tabs.
- The Year list shows only years with data, with *reported* and *shown* counts for the countries in the **Show** selection.
- The chosen year is saved in links and shown in the title, summary line, CSV, images and file names.
- Changing the statistic keeps the year, or moves to the nearest year with data and says so.
- A stalled World Bank request now ends in an error message instead of loading forever.

**0.4.3 (2026-11-28)**
- The greyed-out Scale buttons now show their reason when you hover.
- Two-sided colors use the median of the countries shown as the middle value, recalculated for each map, until you, a preset or a link set one.
- Links no longer carry the outlier comparison when outliers are off.
- Guide: clearer examples for the summary line and stripes, World Bank country spellings, presets keeping earlier statistics, the UNRWA recipe, Venezuela, the health-spending check, and more Glossary terms.

**0.4.2 (2026-11-28)**
- Two-sided colors start the middle value at the median of the countries shown, unless you, a preset or a link set one.
- With an automatic range, the two-sided legend stops at the actual lowest and highest values, so it no longer shows impossible values such as 124%.
- The Scale buttons are greyed out with Two-sided colors and Data year, and say why when you hover.

**0.4.1 (2026-11-28)**
- Search shows exact name and code matches first.
- Formulas accept copied symbols (− × ÷ ≥ ≤ ≠) and lowercase letters, and give clearer messages for a missing bracket or for writing *and* or *or*.
- The Advanced tab warns when a chosen statistic isn't used in the formula or filter.
- Clearer wording for the Missing = 0 tooltip and the CSV's *Dashboard view* row.
- Exported images keep each statistic's letter and code together when the formula wraps.
- This user guide.

**0.4.0 (2026-11-28)**
- Download the current view as **CSV**, **SVG**, **PNG**, or all three in one **zip**. Exports from one click share the same name and local time.
- The Advanced tab allows up to **12 statistics** (A–L), with a caution above 6.
- Opening a shared link with a region selected zooms straight to that region.

**0.3.0 (2026-11-27)**
- **Every setting is saved in the link**, so shared links reopen exactly.
- The **Show** menu for focusing on one region.

**0.2.x (2026-11-26 to 27)**
- **Flag outliers**, compared with the world or with a country's own region.
- **Advanced calculation** tab with formulas, presets, filters and **Missing = 0**.
- **Two-sided colors** with a chosen middle value.
- The Combine tab updates immediately and has **Swap A and B**.
- Extreme values no longer wash out the colors, and the dashboard offers Log or Rank when data is very uneven.

**0.1.0 (2026-11-26)**: first version. Map of any WDI statistic, stripes for old data, Linear, Log and Rank scales, Combine two statistics, a sortable table, and shareable links.

*When the dashboard changes, add a short entry above and update the version line at the top of this guide.*
