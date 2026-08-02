# Readings

What the claims rest on. One entry per source, each with a mechanism-level takeaway and a
line naming what it changes in the build. **No opinion without a source.**

An entry carries an explicit caveat line when the source was not actually consumed. An
honest gap is a record; a confident gap is a lie.

Related: [[KINNOTORI]] states the claims · [[DECISIONS]] cites these · [[FACTORY]] is why
this file exists.

---

### R1 — strangewayscomics.com, read 2026-08-02

**Consumed**: `/calendar` and `/shop-online` fetched and read; `/shop-online` also captured
at `~/Downloads/SCR-20260802-cidt.png`.

**Mechanism.** The site runs a dual nav — a primary bar of eight entries and a mobile
"More" menu that consolidates two of them — over a black concrete texture, with a magenta
band carrying phone, email, address, and hours across the bottom of every page. `/calendar`
renders as *prose*: a date-and-title heading, a venue paragraph, a narrative body, and a
linked partner. No structured fields — no time, no address, no tag.

**Takeaway.** The structural idea is right and the rendering is wrong. A shop's calendar
should be a *place*: one durable URL the customer bookmarks and the owner updates by
adding a row. Rendering it as prose costs all of it — a phone cannot add it to a calendar,
a search engine cannot read it as an event, and the page cannot show two things at once.
The footer band is the strongest thing on the site: the three facts a visitor most often
leaves to find, on every page, in one strip.

**Spec impact.** `/calendar` exists and derives the recurring week from the same `hours`
record the footer reads, so they cannot disagree. The Dates table has typed columns —
Date, Name, Time — and stands with zero rows rather than a paragraph. `Foot.svelte` is the
magenta band's idea with hours added.

---

### R2 — kinnotori.com, read 2026-08-02 from owner screenshots

**Consumed**: eleven captures in `~/Downloads`, cited per record in `src/lib/data/`.
Home `SCR-20260802-cinb`, ordering surface `-circ` `-cirs` `-cisv` `-cipp`, gift cards
`-ciuu` `-civk` `-civr`, location band `-ciwk`, loading state `-cimr`.

**Not consumed**: the live DOM. `kinnotori.com` renders client-side and returns a title
and a loading spinner to a fetch, which is itself the finding — the page has no content
without JavaScript, so it has none for a crawler either.

**Mechanism.** Chrome is a near-black olive bar, ~96px, holding a centred raster logo over
five uppercase entries in a rounded display face: HOME · ORDER ONLINE · SOCIAL · CONTACT ·
GIFT CARDS. The hero is a photo carousel with `おいしいラーメン` set over it. Below,
"FEATURED MENU ITEMS" and a two-column card grid. ORDER ONLINE opens a modal demanding a
delivery address **before** it will render a dish. Gift cards are a Square form behind a
seven-artwork carousel showing one at a time.

**Takeaway.** Three structural defects, all fixable without touching their payment rail.
The menu is behind a form. The nav answers three transactional questions and never the
first one a stranger asks. A carousel is a control that hides six of its seven values and
needs two taps to reveal any.

**Spec impact.** `/menu` is a prerendered document with no dialog in front of it. The
route map opens with Menu, Calendar, Visit before the two transactions. `/gift` renders
all seven cards at once in a grid of seven. `/order` is a two-way fork, not a funnel, and
both forks still point at Square.

---

### R3 — Domain warping (Iñigo Quílez)

**Consumed**: no. This is the standard fBm-of-fBm construction, applied from prior
knowledge of the technique. **VIDEO/ARTICLE NOT READ** — no URL was fetched this session
and no line of `broth.frag` should be defended by citing an authority nobody opened.

**Mechanism, as implemented.** fBm whose *input coordinates* are themselves fBm, twice.
One pass gives clouds; warping once gives smoke; warping the warp gives long stretched
filaments. Octaves are rotated as well as scaled between iterations (`mat2(1.6,1.2,-1.2,1.6)`)
because stacking octaves on the same axes leaves a visible grid at grazing values.

**Spec impact.** `src/lib/gl/broth.frag`. The claim that this reads as fat on a paitan
surface is a *visual* claim and is filed to the REVIEW sitting, not asserted here.

---

### R4 — One Page Love, as a register

**Consumed**: no. Named by the owner as the reference lineage; no page from it was opened
this session. **NOT READ.**

**Takeaway, provisional.** The register the name points at is: one continuous scroll, a
single dominant visual, generous vertical rhythm, and a small number of very large type
sizes. That is a description from the term, not from evidence, and it is written down as
provisional so the next session does not read it as settled.

**Spec impact.** The `/` route is a one-pager and the type scale tops out at 96px. Whether
it reads as this lineage is a REVIEW question. **A scholar pass on three actual pages
should precede any further claim about the register** — no spec may cite R4 as evidence
until then.

---

### R5 — The 30-minute rule

**Consumed**: yes — `SCR-20260802-ciwk.png`, the shop's own location band.

**Mechanism.** "Kitchen closes 30 minutes before closing time." One sentence, and it is
the most useful thing on their entire site: it is the difference between arriving and
arriving in time.

**Takeaway.** A sentence that encodes a rule should be applied, not only printed. Printed,
it asks the reader to do arithmetic against a clock they have to find first.

**Spec impact.** `counterState()` in `src/lib/data/shop.js` returns `open` and `kitchen`
separately, so the state chip reads *Open* / *Last orders* / *Closed* rather than a
boolean. On `/calendar` the same rule is drawn: the gold segment of each day's bar is the
kitchen, and the grey remainder is the room open with the pass closed. The sentence is
still quoted verbatim in three places, because it is theirs.
