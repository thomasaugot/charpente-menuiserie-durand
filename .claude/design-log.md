# Design log

## 2026-11-22 · Admin panel polish (prototype/admin.html)
- Resumen: daily chart is the hero (monotone curve, no overshoot; muted grid, round y ticks, dashed month average in its own column, peak marked, Fri-Sun bands). Hover/touch snaps to a day: guide line, dot, card with the day against the average. Draws once per city+month (rises from baseline, no wipe).
- Two flowing columns: chart + partners table | the month's close + "De dónde vienen". Anomalías full width, two per row.
- Month's close is no longer a navy block: a paper ledger (passport paper) with the amount, a reviewed/sent bar and one stub per partner carrying an ink mark (Enviado navy, Revisado teal, Borrador plain).
- Donut replaced by one stacked bar + ranked list. Metrics: quiet strip, change as a pill with what it compares to.
- Live feed kept (onLive untouched): light card, newest stub in the gift-card gold.
- Monthly report: paper document with letterhead, reference/period/issued/version block, three figures, real tables (grouped activity, line-by-line amount incl. exclusions and caps), total, handwritten signature and the round grit ink stamp (Enviado/Revisado, stamps in on status change). Print stylesheet updated.
- Empty states: scenes, not icon circles (blank Varsovia passport page, blank venue tickets for search, paper slip with "Al día" stamp, unprinted guide QR card, paused gift box).
- Unslop pass: alert icon tiles -> venue photo with severity dot; help cards, Más sheet and categories lose their icon tiles; box tiles are the real mini gift box; guides "Beneficios activados" and the box preview use the gift-card gold; Guía de uso hero is a paper card with the box.
- Rejected before (do not repeat): dark heavy navy hero blocks on light screens; icon in a circle for empty states.

## 2026-12-02 · Night mode sweep (prototype/app-v3.html, index.html)
- Everything that lives on body at night now gets the night surfaces: first-visit tour cards (were white), toasts and the cookie notice (toast was navy on navy, invisible box), the venue label on a map pin (was a white pill, now a dark label).
- Night map: the style's grey-white building outlines, white railways, road edges and airport areas are tinted navy; the map no longer reads as a white wireframe.
- Night reds lighten to #ff8f86 (venue «Cerrado», «Borrar mis datos»); the filled red confirm keeps white text. Unticked checkbox gets a visible edge; disabled «Abrir mi caja» label readable; bar hover no longer goes dark grey; the drawn QR card in «QR no válido» keeps its dark small print.
- Demo page: the day/night button listens only to the live app, never the thumbnails, so its label always matches.
- Day look untouched (pixel-compared against the previous file).

## 2026-12-02 · Prototype ported into the Next app (tokens + components)
- Faithful port of the approved app-v3 look, no redesign: day tokens and `html.night` in theme.css, the 3D gift box and the gift ticket as Tailwind utilities in styles/objects.css, keyframes as in the prototype.
- Primitives restyled: Button (ink/green/gold/quiet, 54px, radius 14, waiting gold), sliding ES/IT pill, sheets on <dialog>, bottom flash toast, fields with their own focus edge, lime checkbox, dropdown list.
- New: BottomNav (floating pill, capsule glides with GSAP, top bar from 1024), Segmented with «pronto», Chip, RoundButton, Avatar, Stepper, Skeleton, VenueCard (rail/list/grid), GuidePick (cover, gold kicker at night), GuideNote (paper quote), BoxTile, GiftTag, GiftBox, BoxTicket (exact gcard: live clock, gold paper, ink stamp, notched stub, tilt light), WalletTicket/Wallet (stacked tickets).
- Preview: /es/zzdesign, day/night switch, every sheet and list openable.

## 2026-12-02 · Step 2 screens in the Next app (port, no redesign)
- Landing /, guide welcome /guia/[id], Explorar /explorar and QR no válido built as faithful ports of app-v3 (inicio, gw, explorar, q warn layout), day and night, 390/768/1440 compared shot for shot with the prototype.
- Explorar adds the district filter as a chip that opens the house Dropdown (list opens 248px wide so a neighbourhood fits on one line); everything else is the prototype: cover pick by time of day, search beside the title on a computer, chips that fade at the edge on a phone, one rail per category or one grid when searching, «Nada por aquí» + «Quitar filtros».
- Blocks rise in with a short stagger after the loader (y 10, 0.6s, expo.out), nothing else moves.
- VenueCard and GuidePick now switch at 601px like the prototype (were 768).

## 2026-12-02 · Step 3: venue page /local/[slug] (port, no redesign)
- Faithful port of app-v3 `local`: photo header (58svh phone, 64svh tablet, sticky rounded column on a computer, 1.08fr/1fr grid), white back/save/share discs, body sheet over the photo, Recomendado/Visitado/welcome pills, meta with open (teal) or closed (red), paper guide note, «Cómo llegar» (Apple Maps on Apple devices, Google elsewhere) with the address beside it, gift card with the three drawn boxes, the Polish words card with recordings, conditions.
- Main action per state, prototype wording: green «Estoy aquí» (QR hand-off card on a computer), quiet waitline with the time left, daily limit, a box open elsewhere (+ «Ver mis cajas»), gold «Caja abierta · hh:mm:ss» ticking, paused (fine text). Links stop at the opening-flow routes.
- Share sheet on the house Modal: chat preview + 4-column app discs (brand colours as tokens), copy toasts «Enlace copiado», Instagram/Más use the phone's share menu, fall back to copy.
- Motion: the card photo flies from Explorar into the header (620ms, power2.inOut, veil under the nav, text slides up once it lands); otherwise the photo settles from 1.1 and the blocks rise. Phone/tablet header drifts at 0.35 of the scroll, as in the prototype.

## 2026-12-02 · Step 4: opening a box (port, no redesign)
- Faithful port of app-v3 `escanear`, `activar`, the warn screens and `caja`, on real local data. Compared shot for shot with the prototype at 390, 768 and 1440, day and night.
- Activate: «Estás en» + the 3D box with its paper tag, people stepper, the three conditions, lime checkbox, gold «Abrir mi caja» that waits and says why («Marca primero…») with a shake of the row; the nav steps aside on a phone. Tablet: box at 1.3 and the people question at 26px, as in the prototype.
- Opening: the box ticks in the hand while the server decides; only once it says yes do the lid fly, the light rise, the voucher lift and the room go navy (1650ms), with the hejnał trumpet and a vibration, then confetti and the ticket. The whole document stays navy from the opening to the ticket, so the page change never flashes white (checked frame by frame at 390 day and 768 night).
- Ticket: the approved gcard as it was, «Enseña esta pantalla al personal», the line for the staff in Polish, the gold dot on «Cajas» while a box runs (prototype .badge). Expired: light screen, greyed struck ticket, when the next box is ready.
- Refusals in the prototype's one warn layout: scan first, other box open, wait, 4 in 24 h, paused, offline, QR not valid. The drawn box stands still in its colours (prototype .ill), grey only when the place is paused.
- Computer: QR hand-off with the warm pool scaled to the bigger box; tablet scans with the camera (BarcodeDetector, jsQR fallback), denied and no-camera screens.

## 2026-12-03 · Step 5: Mis cajas, Descubre, Mapa, Ayuda (port, no redesign)
- Mis cajas: the running box on gold paper with its live countdown on top (kept on the phone for offline), the install card after the first box, the Kraków passport as a cream booklet (one page per district swiped sideways, ink stamps in the kind's colour, pressed crooked with grit, gold seal for a full district, plain gold at night), favourites, welcome gifts on warm gold paper, next boxes with «Visitado», the three-frame first-box strip; on a computer the history wallet and «¿Te gustó el tour con X?» sit sticky beside it (1.7fr / 1fr).
- Descubre más: gifts then up to four places with a box; nothing left: four opened boxes tagged «todo abierto» in the warn layout.
- Mapa: OpenFreeMap positron re-tinted from theme tokens (warm paper, blue Wisła, green Planty; navy at night with edges and railways darkened), photo pins with gold/grey badge, chosen pin navy and named, the card sheet over the map's foot on a phone with «Mi ubicación» stacked above it, the list beside the map on a computer (hover lights the pin). Fades in once the tiles are drawn, never a blank canvas.
- Ayuda: Old Town hero with the guides' faces, the rules drawn as objects (gold ticket, box with its 12 h tag, four boxes, welcome card), FAQ on the house Disclosure, navy trouble card over a faint Kazimierz, 112 big and red, install and recommend rows opening their sheets, night mode Segmented (auto / siempre / nunca), privacy. Two columns on a computer.
- Compared in the browser on :3000 afterwards (step 5b).

## 2026-12-03 · Step 5b: cookie notice, first-visit tour, wipe (port, no redesign)
- Cookie notice as the prototype: navy strip over the nav (bottom edge where the nav hides, low on a computer), lime cookie and «Entendido», toast-in/out, night #1f2a52. Only on the screens inside the app.
- Tour on Explorar after the notice is accepted (700 ms): lime outline cut out of a navy dim, white card «Paso X de 3» with dots (lime current, pale green done), Saltar / Atrás / Siguiente / Empezar (green). Card under the target when it fits, else above; outline and card glide .28s between steps, still under reduced motion. Escape skips, arrows step, card takes focus. Replay: green «Ver el recorrido» on the Ayuda hero (bottom right on a computer).
- Ayuda privacy: red quiet «Borrar mis datos de este móvil» opens the house sheet; red warning block when a box runs («hasta las 22:30»), red confirm, quiet cancel; then the landing and the toast «Listo: tus datos se han borrado de este móvil».
- Ayuda rules: the 12 h box is navy with its paper tag, as in the prototype (it was greyed).


## 2026-12-04 · First-load loader: the scan writes the code, reads it, the logo comes out of it
- Kept the QR concept. From the first (server-rendered) frame: the four lime viewfinder corners, the code's eyes in the logo's two greens (forest ring, leaf pupil; tokens --color-logo-forest / --color-logo-leaf sampled from logo.png, the small alignment eye too) and the logo's folded map in a 9x7 clear window in the middle. No blank first half second.
- The scan line writes the code: rows land top to bottom as the line passes (y -0.7 module to 0, power4.out, 0.22 s, 0.018 s per row). No more swarm of spinning squares. If the page is not ready, the line keeps passing downward at 0.9 s, never back and forth. No glow on the line.
- The read: corners snap in 6% (back.out(3), 0.18 s), the whole code flashes lime for ~0.08 s, then the squares, eyes and corners drop under gravity from the centre out. Only the map stays; it unfolds into the whole logo (clip opens from the map's outline, back.out(1.4), no rotation, no wobble) and flies into the header logo (path re-measured every frame, so a header still rising is followed). The header logo stays hidden while the loader carries it and swaps in on the landing frame: no double logo.
- The ground opens as a circle (expo.out, 0.7 s, 0 to 140vmax) and the page's own entrance starts as it opens (new loaderOpening moment), so the circle reveals the real page, not bare ground.
- Night: the logo uses a night drawing with the wordmark in paper (logo-night.png), no white halo, also in the header and on navy screens (BrandLogo). Modules paper on navy.
- Modules overlap (1.04, no rx): no seams. Stage: phone min(64vw,260px), tablet 300px, computer min(42vh,380px).
- First visit only plays it in full (~2.2 s to content; hc_loader_seen once done). Later cold loads: the code is written in ~0.35 s, read, snaps shut into nothing from the middle and the map unfolds on its way to the header (~0.55 s exit; the 600 ms appReady floor sets the rest). Reduced motion: the finished still composition, then out.
- Rejected before (do not repeat): folded-map stroke draw, cartoon St Mary's towers + melody ribbon, gift-box exit, random spinning swarm build, glows, elastic logo pop with a long centred hold.

## 2026-12-05 · 404, second attempt: a pin dropped on the Rynek
- Replaces the drawn folded map on white («better but not premium»; the desktop had no top bar, a small grey panel and a narrow column).
- Photo-led like the Ayuda hero: the Rynek at dusk (HC's own photo, public/assets/images/notfound/rynek.jpg), full-width rounded card, navy scrim on the words' side only. Title «Esta página no existe» on the photo, the line under it; on a computer the two ways out (green «Ver los sitios», quiet «Volver al inicio») sit under the words inside the photo, on a phone/tablet right under the card.
- The one detail: a crafted red pin (shaded body, highlight, paper head, soft shadow on the cobbles) planted on the square with the paper tag «Fuera del mapa». It falls with gravity once the loader has opened (0.52 s power3.in), squats a touch on landing, the shadow gathers under it, the tag swings down to rest (expo.out). Reduced motion: landed at once. Checked frame by frame at 1440.
- Real content below: «Mientras tanto, los favoritos de los guías», three Explorar VenueCards from the catalogue (one per category, guide's places, open first); a rail on a phone, three columns from 601px. No cards if the catalogue cannot be read.
- The tourist nav now shows on the 404 (top bar on a computer, pill on phone/tablet) with no place lit.
- Unmatched URLs now answer HTTP 404: the real screens moved into the route group app/[locale]/(app)/ with loading.tsx, so the catch-all is no longer inside a loading boundary that streamed a 200.
- Rejected before (do not repeat): drawn folded map with a route walking off it to a pin, on white.

## 2026-12-05 · 404, third attempt: a guide asks «Zgubiłeś się?»
- Second attempt (Rynek photo + dropped pin) judged «still very basic, it doesn't bring personality»: well made but generic. Kept as atmosphere only.
- The headline is the Polish a guide would ask, «Zgubiłeś się?», set as the biggest type in the app (new .text-lost, 52 / 76 / 96px), with how it sounds in lime (zgu-BI-uesh shie, venue-phrase style) and what it means («¿Te has perdido?» / «Ti sei perso?»). No play button: no recording exists in public/assets/audio/pl/. The h1 «Esta página no existe» follows as the smaller line, then the body and the two actions (on the photo on a computer, on the ground under it on phone/tablet).
- A real guide takes over: the venue page's paper GuideNote from the guide with a photo who signs the most places (Lorena today), «Sin agobios: hasta los guías nos perdemos alguna vez por Kazimierz. Te dejo los sitios a los que iría yo ahora.», signed «guía desde 2019». Heading in her voice «Dónde iría yo ahora»; her favourite and her own places first, the other guides' picks fill the row. Computer: note opens the row of three cards; phone: note then rail.
- Rejected before (do not repeat): drawn folded map; photo + pin as the whole idea.

## 2026-12-05 · Panel P1 in the Next app: login, frame, Resumen, Equipo (port, no redesign)
- Faithful port of prototype/admin.html on real local data: computer sidebar with the navy pill gliding between sections, tablet icon rail that opens over a dim, phone top bar (logo + «Cracovia · nov 2026» opening «Ciudad y mes») and bottom bar with its capsule and «Más» sheet; editor menus without Reportes, Reglas, Equipo.
- Login: the old town photo, mini box + logo row, «Enviarme el enlace», the teal «Enlace enviado a…» note. Real magic link through the local inbox; no demo buttons.
- Resumen: four figures with change pills, the daily chart (monotone line rising from the axis, Friday to Sunday bands, average dashes, peak, hover/touch tooltip), Partners del mes (cards under 860px), the paper ledger with ink marks (admins only), De dónde vienen, Anomalías two per row or the «Al día» stamp, empty city as the blank Varsovia passport.
- Equipo y registro: change log, team with Pendiente / roles and the «Más» row menu (sheets on a phone), permissions, invite sheet with the custom role list; every change undoable from its toast.
- Pages change like the prototype: old page fades, new blocks rise 12px in turn (380ms, 40ms apart).

## 2026-12-11 · Legal pages (privacidad, cookies, condiciones, aviso legal) · not judged yet
- One layout, one object per text that says the essential before the reading: Privacidad is a traveller's form on the passport's cream paper (name, email, phone, card left blank under a «Sin nombre» ink stamp, beside the four things the app writes down); Cookies the app's lime cookie on navy with three facts; Condiciones Ayuda's drawn rules; Aviso legal the company's card with Kazimierz beside it.
- Text in a 68ch column, real lists, no numbered clauses, no lines. Computer: the four texts and the blocks of the one being read stay beside it. Phone: the other three at the foot.

## 2026-12-11 · Panel 404 and links to the legal pages
- Panel 404: inside the panel's frame, same shape as the no-access screen. New scene «lost»: a paper slip with the red ink stamp «404 · no existe» (ring «PANEL DEL EQUIPO»). Ink «Volver al resumen», ghost «Abrir la guía de uso». No section lit in the menu.
- Activate: teal «Leer todas» on the same row as «Acepto estas condiciones», outside its label. Cookie notice: underlined «Más sobre las cookies» after the text.
- Not yet looked at in a browser.

## 2026-12-12 · Durand home hero, light split (replaces the rejected dark hero)
- Rejected before (do not repeat): the dark full-bleed hero with the photo under a heavy scrim and a big display title («looks dark as fuck, the title is gross»).
- White ground, text left (firm line, two-line Dosis title «Charpente, menuiserie et ossature bois», a Dosis lead, «Demander un devis» + the phone), the same roof-frame photo right, cut along a rafter (clip-path slant), full height. Phone/tablet: text first, the photo below with a slanted top edge.
- Motion: the photo rises from a flat bottom edge into its slant, the image settles from a slight zoom, the text staggers up. Reduced motion: all shown at once.
- Checked in the browser at 1440, 768, 390.

## 2026-12-12 · Durand home "Qui sommes-nous ?", less AI-looking · not judged yet
- Replaces: mono uppercase eyebrow + four equal white cards with tinted icon tiles and Title Case titles (judged "AI looking").
- Now: sentence-case kicker in dark orange, title, two paragraphs, the four strengths as a plain 2 x 2 list (bold title + one sentence, space only, no boxes, no icons), two actions. Right: a tall real photo of trusses going up (charpente-traditionelle img22) with a smaller drone view (img16) overlapping its lower left corner in a white frame.
- Hero at this point (accepted after many rounds): full photo, white oval glow behind the text only, grey Gotham title on two fixed lines "Charpente, menuiserie" / "et ossature bois", white phone pill with a medium grey border. Rejected along the way: dark scrims, an even white wash ("too white"), a text/photo split ("NOOOO").
- REJECTED («i hate the new design», «i dont even understand the choice of images»): the 2 x 2 plain list + tall truss photo with an overlapping drone inset. Do not put unrelated job photos in this section.
- Next attempt: text left as before; right, ONE dark panel (top bar / footer grey under the faint brick texture) holding the four strengths 2 x 2 with light orange icons, no tiles, no separate cards.
- REJECTED («its worse»): the single dark brick panel. Back to the original 2 x 2 cards, polished only: no mono eyebrow, no tinted icon tiles, hairline border instead of heavy shadow, sentence-case titles.
- REJECTED («creativity: 0»): plain white text cards. Next: the four strengths as big condensed Gotham words stacked on the right, sentence under each, orange on hover.
- REJECTED («degueulasse»): big condensed strength words. Next: three real figures (2020, 48 h, 10 ans) large in orange Gotham on the right.
- REJECTED («horrible»): three big orange figures. Next: three photos of finished jobs on the right (ossature house large, bardage extension + pool terrace under it).

## 2026-12-12 · Durand home "Qui sommes-nous ?", rework · not judged yet
- Rejected before: three job photos (ossature house, bardage cube, pool terrace) in rounded frames ("choice of images horrible", "boring rounded frame"), plus an outlined second button ("third button variant").
- Now: more copy (who, where, trades, devis-to-pose with own team), four short facts (2020, Missillac, décennale, devis gratuit), one filled button only. Team photo (upscaled) square-cornered, running to the right screen edge. Below, a full-bleed strip of one job in three real photos, unequal widths, thin gap: workshop (ct-32), crane lift (ct-37), CMD worker guiding the truss (ct-39), title + sentence under each.
- Same day: the team photo cut by the right screen edge, full text height, was rejected ("wtf is this shit"): the 1184px source blown up and cropped looked soft. Now the photo sits under the title at its own 16:10 ratio, max 40rem, with a caption; text, facts and button in the right column, bottom-aligned with it.
- Then: facts row rejected ("the stats dont bring nothing"), photo at 40rem still "horrible" quality. Now: kicker+title left, paragraphs right, team photo small (18rem) with caption, button; the sharp 3-photo job strip is the large visual.
- Then: team photo at 18rem "tiny af", 3-photo strip "horrible", "be a little creative". Now: edge-to-edge mosaic, 4px paper gaps, text is a tile (cols 1-5, 2 rows); team photo wide top right (cols 6-12); crane lift + CMD carpenter under it.

## 2026-12-12 · Durand home testimonials · rejected list
- Rejected: original 3 white rounded cards carousel over dark wood with dots and avatars ("outdated, ugly"); open two-column masonry of plain quotes on dark, sticky title ("shittier"); one large review at a time with arrows over wood ("horrible"); 3-card carousel back with square cards and arrows ("horrible", and going back is forbidden); same on orange ground with dark cards ("worst ever").
- Then: light-ground endless marquee of grey review blocks, Google link top right ("horrible").
- Then: full-width finished house photo with 3 short reviews pinned as white blocks ("nul et horrible").
- Then: list of word-for-word quote phrases with the full review in a sticky panel ("NUL").
- Then: bento grid, Lucie in big orange tile, dark/light tiles ("je deteste").
- Then: chat thread of review bubbles on brick ("quite good"). Kept.
- Contact: joined block, dark info panel left + white form right ("i dont like it").
- Contact: row of 3 white contact blocks + form block + hours on brick ("dont like it either").
- Contact: van photo left with details, form right ("this is a contact section, not a gallery").

- 2026-12-12 Contact: carpenter photo at top of the details strip REJECTED ("wtf is that"). Never a photo in the contact block. Personal tone carried by copy only (lead naming Melvyn, signed note in Gotham).
- 2026-12-12 Contact: white block + grey strip with signed note REJECTED ("i dont like this version"). Next: grey ground, left column phone-first ("Le plus simple, c est de nous appeler"), form in a white card right.
- 2026-12-12 Contact: phone-first left column on grey REJECTED; Thomas prefers the earlier white block (form 8 cols + grey details strip, original copy). Restored it. All "personal" variants rejected.
- 2026-12-12 Footer: rebuilt "premium": CTA band (Gotham title, big phone, quote button), 3 columns (firm / all services in 2 cols / contact + square social), bottom bar, giant cropped DURAND wordmark white 6%. Brick texture removed. Awaiting verdict.
- 2026-12-12 Footer: CTA band + giant DURAND wordmark REJECTED violently ("not an advertising or design agency, it is a carpentry company"). Never agency tropes (giant wordmarks, big CTA bands) on this site. Now: sober 3 columns + bottom bar, brick texture back.
- 2026-12-12 Services: dark charcoal section felt too heavy mid-page ("very strong in the middle"). Switched to light grey surface-2, dark text, white CTA card without border.
- 2026-12-12 Critique fixes: bardage duplicate photo replaced (bardage-12), About button -> "Voir nos réalisations", top bar Facebook -> Instagram, one left edge everywhere (section px-6 lg:px-12 + max-w-7xl, navbar too), shorter hero fade, kickers only on About + Contact, Services: first service wide feature + 8 in 4 columns.
- 2026-12-12 Service pages aligned on the home: white ground, Gotham h1/h2 (InitialTitle dropped), square corners, 4px photo gaps, gallery on brick, related services in 3 columns, same left edge (px-6 lg:px-12 + max-w-7xl).

## 2026-12-12 Service page rebuilt with content (after "meh" / "bring nothing")
- Hero: full-screen service photo like the home hero (settle-zoom, white glow inside the clipped layer, sloped fade), text left, quote button scrolls to #contact on the same page.
- Then: Nos chantiers (real jobs) > "Comment se passe votre chantier" (3 true steps + crane photo, brick) > photo strip with arrows (replaces the folded gallery band) > one matching real Google review on charcoal (none if no match) > FAQ with custom Disclosure > the home contact block > other services.
- Rejected before: white split hero with 5-tile mosaic, folded "Voir les N photos" band.

- 2026-12-12: the full-photo rebuild (steps, strip, review, FAQ, contact) was rejected as "the worst". Reverted to the white split hero + mosaic version.
- 2026-12-12: "Toutes les photos" removed from service pages (folders mix in other trades photos). Hero mosaic + Nos chantiers carry the pictures.
- 2026-12-12: "Toutes les photos" is now the home-page carousel (strip + arrows) instead of the folded grid.
- 2026-12-12: "Découvrez nos autres services" redone as photo tiles (cover photo, name on dark fade, 2 / 5 columns, brick ground) instead of a text link list.
- 2026-12-12: photo tiles for other services rejected ("never asked for more pictures"). Now white blocks on brick, name + orange square arrow, hover charcoal, 2 columns. No photos.
- 2026-12-12: white blocks + arrow ("be more creative"). Now one big flowing line of service names (heading size, body font) separated by orange slashes, on brick.
- 2026-12-12: flowing slash list rejected ("degueullasse"). Now: names list left, hover/focus shows a white preview panel right (title, description, "Voir ce service"); phones show descriptions under names.
- 2026-12-12: hover preview panel rejected ("hate it"). Now: deep orange (primary-text) block above the footer, white names in 3 columns with sliding arrows, no photos, no cards.
- 2026-12-12: orange band rejected ("destroyed my eyes"; never a full orange ground). Now: one white block with shadow like the home contact block, brick side strip with title + line, names in 2 columns with small orange arrows.
- 2026-12-12: new /realisations page: white header (kicker, Gotham h1, factual lead, service filter buttons), 15 real jobs from the 2.0 folders in a 7/5 then 5/7 rhythm grid (cover, title, year, services, photo count), lightbox per job, home contact block at the end. Nav "Nos Réalisations" now links to it; home jobs get a "Voir toutes nos réalisations" button.
- 2026-12-12: /realisations: contact form removed; 7/5 big cards replaced by 3 columns (photos were too big for their quality), cover + 4 thumbnails (+N on the last).
- 2026-12-12: /realisations closing CTA = calm white panel + brick strip ("Un projet comparable ?"), quote button to /#contact, phone, reassurance.
- 2026-12-12: "Un projet comparable ?" rejected, now "Parlons de votre projet".
- 2026-12-12: new /contact page: header (kicker, Gotham h1, lead) + the approved contact panel (form + brick details strip, now with zone d intervention), shared with home via ContactPanel. Nav "Contactez-nous" and every "Demander un devis" go to /contact.
- 2026-12-12: /contact h1 "Un projet en tête ? Parlons-en !" at hero size rejected ("horrible", broke on Parlons-/en). Now h1 "Contactez-nous" at text-title size + lead, no kicker.
- 2026-12-12: /contact "looks flat": header now on a brick band, the white contact panel overlaps its lower edge (-mt), shadow onto white below.
- 2026-12-12: /contact: deeper shadow (shadow-raised) on the panel; its details strip flat light grey there (brick strip melted into the brick band).
- 2026-12-12: /contact panel details strip: white (grey and brick both melted into the brick band).
- 2026-12-12: approved ("i love it"): /contact = brick band + white panel overlapping with shadow-raised, flat light grey details strip.

- 2026-12-12 /realisations: header on brick band + white filter panel overlapping it (shadow-raised), same layering as /contact. APPROVED: "its beautiful. wowo i love it".
- 2026-12-12 service pages: same layering. Brick band with back link, kicker and h1, then a white panel (shadow-raised) overlapping it with description, CTAs and the photo mosaic flush to the panel edge. Awaiting verdict.
- 2026-12-12 Page titles (service, realisations, contact) all text-hero-title, no width cap: "titles should be as big as they used to be, and not wrap when not needed".
- 2026-12-12 New /services page: brick band (h1 "Tous nos métiers du bois") + 11 white service cards (shadow-raised) riding over it, then the realisations CTA. Nav "Nos Services" opens it; "Tous nos services" first in the mobile list; service back link goes there. Awaiting verdict.
- 2026-12-12 /services v1 (11 white cards in a 3-col grid over the brick band) REJECTED: "not very original, same grid layout as the next and previous pages". v2: three trade chapters (Charpente / Construction bois / Menuiserie et finitions), each one large photo + services as text; layouts panel over band, then wide photo + 2 cols, then split photo right. Awaiting verdict.
- 2026-12-12 /services v2 (three trade chapters) REJECTED: "i understand nothing of it". v3: one white panel over the band, an index of the 11 services (small square photo, name, 2-line description, arrow), 2 columns on desktop. APPROVED: "yeah much better".
- 2026-12-12 Legal pages: old frosted rounded card replaced by the house layering: brick band (kicker + hero h1), white panel overlapping it with the document at 65ch and a grey side column (email, phone, quote, other legal page). Awaiting verdict.
- 2026-12-12 Footer line "Aucun cookie de suivi sur ce site" REJECTED: "brings no value". Removed.
- 2026-12-12 Loader v2 (brief: "impress without being too much"): brick wall ground, logo drawn in left to right by a clip (0.8s power3.inOut), tagline "Charpentiers et menuisiers à Missillac depuis 2020" rises; exit: content lifts, wall cut away bottom-up (clip, 0.7s expo.inOut) onto the page brick band. Min 1100ms. Awaiting verdict.
- 2026-12-12 Loader v2 (brick ground, logo clip-wipe, tagline, wall cut away) REJECTED: "super boring and classic". v3: "levage": white ground, an SVG roof truss whose six beams drop in one by one and lock (back.out), logo rises under it; exit: the frame dips then is lifted off the top like by a crane, ground fades. Min 1600ms. Awaiting verdict.
- 2026-12-12 Loader v3 (SVG truss levage) REJECTED: "wtf is this building horrible svg shit". Never an illustration in the loader. v4: ground of 6 horizontal boards (bg / surface-2, bardage), logo lands with a firm stamp (scale 1.18 to 1, power4.in); exit: logo fades, boards slide out alternately left/right from the top (expo.inOut, stagger 0.06). Min 1300ms. Awaiting verdict.
- 2026-12-12 Loader v4 (bardage boards) REJECTED: "horrible". v5 (logo flying into the navbar) and v6 (job photos rising in a frame, last one filling the screen) REJECTED before review: "stop building things every other website has", "id rather have no loader than the same as half the internet". DECISION: no visible loader. A plain page-colour cover stays only until the app is ready (fonts), fades in 0.2s, min 0ms.
- 2026-12-12 Loader v6 (job photos) REJECTED: "horrible", "no pics in it". Then "i want a loader ffs". v7: built from the logo geometry. Two full-screen panels clipped along the white channel between the C and the D of the mark (measured: x 50%, y 42%, slope 0.888); in: the halves slide together along the diagonal (expo.out 0.9s); out: they pull apart perpendicular to the channel, the screen opens along the logo gap. Min 1500ms. Never: illustration, photos, boards, brick wipe, logo-to-navbar. Awaiting verdict.
- 2026-12-12 Loader v7 APPROVED as an idea ("so much greater, but it lacks something"; "we hardly see it, white against white"). v7b: halves slide in over a charcoal ground (charcoal closes up as they lock), hit with a 4px recoil then settle, company name drawn in under the mark; exit: name goes, slabs get a deep drop-shadow and pull apart. Awaiting verdict.
- 2026-12-12 Loader v7b (charcoal ground, recoil, name drawn in, shadows on split) REJECTED: "gross and too much", "it was better right before". Restored v7 exactly (white halves on white, slide along the diagonal, split along the channel). Lesson: on the loader, add nothing; Thomas preferred the plain v7.
- 2026-12-12 Loader v7c: v7 + one change: the ground behind the sliding halves is charcoal at 10% (soft grey) and the travel is 0.28 instead of 0.18. Awaiting verdict.
- 2026-12-12 Loader v7 restored then REJECTED again ("already rejected, why bring it back"; "i liked it, but white on white makes it impossible to see"). v7d: v7 + mid grey ground (charcoal 30%) behind the white halves, C set first then D fits in, larger mark (w-64 / md:w-26rem), page entrance unlocked as the split starts. No name, no recoil, no shadow. Awaiting verdict.
- 2026-12-12 Loader v7e APPROVED: "yeah this is great now" (v7d + panels twice the screen so no grey shows at top/bottom, only the diagonal gap). v7f ("make it even greater"): exit only refined, nothing added: halves leave back along their diagonal while pulling apart (shear), D first, C 0.08s later. Awaiting verdict.
- 2026-12-12 Loader v7f: "i dont really see a difference". v7g: split slowed to 1.2s, mark pieces scale to 1.15 as their halves leave (depth). Awaiting verdict.
- 2026-12-12 Home about: white mat around the team photo removed (the only framed image of the site); flush photo with shadow-raised instead.
- 2026-12-12 Home about team photo: shadow removed too ("doesnt match the rest"). Photos site-wide: flush, no frame, no shadow.
- 2026-12-12 Thomas: "i find the new web perfect".
