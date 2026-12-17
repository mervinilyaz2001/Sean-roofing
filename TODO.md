# Sean's Home Health Services: what's left before launch

This is a concept site. Everything on it comes from Sean's Google Business Profile
(name, phone, Castlebar, Co. Mayo, Monday to Saturday hours, 5.0 from 7 reviews) or is
general advice about roofs, gutters and walls. Anything that's a fact about Sean's business
and isn't confirmed is either a highlighted `[PLACEHOLDER]` or hidden until it is.

Most details live in the `CONFIG` block at the top of `script.js`. Change them there and
the page updates. Also update the matching text written into `index.html` (search for
`data-config`) and the JSON-LD block in the `<head>`, so search engines see the same thing.

## 1. Questions for Sean

**Contact**
- [ ] Is 086 378 3195 on WhatsApp? Every "WhatsApp" and "Send a Photo" button relies on it. If not, swap those buttons for "Call" or "Text".
- [ ] Email address for the contact section (`CONFIG.email`) and for the quote form (step 2).
- [ ] Exact working hours, e.g. "Mon to Sat, 8am to 6pm" (`CONFIG.hours`).
- [ ] Facebook page, if he has one (`CONFIG.facebookUrl`). The footer link stays hidden until it's set.
- [ ] Does he want his surname used anywhere (`CONFIG.ownerName`)?
- [ ] OK to show "Castlebar, Co. Mayo" only, or does he want his full address shown? (Currently town only, on purpose.)

**About the business**
- [ ] How many years he's been doing this (`CONFIG.yearsTrading`). Used in the FAQ "Who is Sean?" answer.
- [ ] Is he insured? If yes: set the hero badge to `data-show="true"` (search `[Fully insured]`) and add a 5th "Why Sean" point.
- [ ] Does he give every customer a price before work starts? The "How it works" step 3 and the FAQ "How much will it cost?" assume he does.
- [ ] Does he come out quickly for storm damage and leaks? If not, hide the storm banner (`#storm`, set `data-show="false"`) and the hero card, and reword the FAQ "Can you fix a leak after a storm?".
- [ ] A line or two about Sean for the FAQ "Who is Sean?" answer.

**Services** (each one has a pop-up in `index.html`, inside `<div class="svc-store">`)
- [ ] Roof repairs: which jobs does he take on? Slates, tiles, ridge tiles, flashing, chimneys, flat roofs, felt?
- [ ] Roof cleaning: how does he do it? By hand, soft wash or power wash? Does he apply a moss treatment after? The FAQ "Will cleaning the roof damage it?" needs adjusting to match.
- [ ] Gutters: does he repair them too (joints, brackets, downpipes), or clean only?
- [ ] Power washing: does he re-sand paving joints, or apply a treatment after washing?
- [ ] Painting: walls, sills, fascias, windows, doors? Any interiors?
- [ ] Anything he does that's not on the site (e.g. fascias and soffits, chimney work, window cleaning)?
- [ ] FAQ "Do I need to be at home?": check the answer matches how he works.

**Areas**
- [ ] How far does he travel? The area checker list in `CONFIG.areas` is a starting guess around Castlebar (Westport, Newport, Foxford, Ballina, Swinford, Kiltimagh, Knock, Claremorris, Ballinrobe and the villages in between). Edit, add or remove towns freely.
- [ ] If the list changes a lot, update the map labels in the `#hubTowns` SVG too, and the FAQ "Which areas do you cover?".

**Reviews**
- [ ] Copy 3 of his Google reviews in, word for word, with the reviewer's first name and town (or "Google review"). They go in the hidden `review-grid` in the Reviews section. Then change `data-show="false"` to `"true"`. Never write or edit review text.
- [ ] Check "neat, tidy, respectful of the house" still matches what his reviews say (taken from the review summary).
- [ ] Update `googleRating` and `googleReviewCount` in `CONFIG` as reviews come in.

## 2. Make the quote form send to Sean

Right now, pressing "Send to Sean" opens WhatsApp with the enquiry typed out, so it works
without any setup. To have enquiries arrive by email instead:

1. Create a free access key at web3forms.com using Sean's email address.
2. Paste it into `CONFIG.web3formsKey` in `script.js`.
3. Send a test enquiry and check it lands in his inbox (and not in spam).

## 3. Photos

Every image on the site is currently an illustration made for the concept, so there are no
blanks. Swap in Sean's own photos as he sends them: see `images/README.md` for the file
names and what each photo should show. Same file name = it replaces the illustration.
Real photos of Sean's own jobs are worth far more than illustrations or stock photos.
Once there are real before/after pairs, change the "Before & after" eyebrow back to
"Recent work" and say where each job was in the captions under the sliders.

Also still hidden until confirmed (they reappear automatically once filled in `CONFIG`):
the email row in Contact, and the years-trading line in the FAQ "Who is Sean?".

## 4. Launch checklist

- [ ] All `[PLACEHOLDERS]` filled in or removed (search the HTML for `class="todo"` and `TODO`).
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from the `<head>`.
- [ ] Add the live URL: `<link rel="canonical">`, `og:url` and `og:image` (a 1200x630 photo), plus `url` in the JSON-LD.
- [ ] Add `email`, `openingHoursSpecification` and the street address to the JSON-LD once confirmed.
- [ ] Web3Forms key added and a test enquiry received.
- [ ] Link the website from Sean's Google Business Profile.
- [ ] Check on a phone: Call, WhatsApp, the form and the Google reviews links all work.
- [ ] After changing `script.js` or `styles.css`, bump the `?v=` number where `index.html` loads them, so phones don't keep the old copy.
