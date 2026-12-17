/* ============================================================
   BUSINESS DETAILS
   Edit these and the whole page updates. Anything still in
   [SQUARE BRACKETS] shows as a highlighted placeholder until
   it's filled in. Also update the matching values written in
   index.html (search for "data-config") and the JSON-LD in the
   <head>, so search engines see the same details.
   ============================================================ */
const CONFIG = {
  businessName: "Sean's Home Health Services",
  ownerName: "Sean",                 // TODO: add a surname if Sean wants it used
  phoneDisplay: "086 378 3195",
  phoneTel: "+353863783195",
  whatsapp: "353863783195",          // TODO: confirm the 086 is on WhatsApp
  email: "[EMAIL]",                  // TODO: confirm with Sean
  town: "Castlebar",
  county: "Co. Mayo",
  hours: "Monday to Saturday",       // from his Google profile. TODO: confirm the times
  yearsTrading: "[YEARS]",           // TODO: confirm with Sean (a number, e.g. "12")
  facebookUrl: "[FACEBOOK URL]",     // TODO: full https:// link, if he has a page

  // Google rating, as shown on his profile (checked December 2026). Update as reviews come in.
  googleRating: "5.0",
  googleReviewCount: "7",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Sean%27s+Home+Health+Services+Castlebar&query_place_id=ChIJnQtnop5dWUgRO8yZ7qLwlCg",

  // Areas covered, used by the "Do you cover my area?" checker.
  // TODO: a starting list around Castlebar. Confirm with Sean how far he travels and edit freely.
  areas: {
    castlebar: { label: "Castlebar and nearby", towns: ["Castlebar", "Breaffy", "Turlough", "Belcarra", "Ballyheane", "Islandeady", "Ballyvary", "Balla"] },
    west:      { label: "Westport side",        towns: ["Westport", "Newport", "Kilmeena", "Murrisk"] },
    north:     { label: "Foxford and Ballina",  towns: ["Foxford", "Pontoon", "Knockmore", "Ballina"] },
    east:      { label: "Swinford side",        towns: ["Swinford", "Kiltimagh", "Bohola", "Knock"] },
    south:     { label: "Claremorris side",     towns: ["Claremorris", "Ballinrobe", "Partry", "Hollymount", "Mayo Abbey"] }
  },
  // Other names people might type, pointing at a town above (Irish names and other spellings).
  townAliases: {
    "Caisleán an Bharraigh": "Castlebar", "Cathair na Mart": "Westport", "Baile Uí Fhiacháin": "Newport",
    "Béal an Átha": "Ballina", "Béal Easa": "Foxford", "Béal Átha na Muice": "Swinford",
    "Coillte Mach": "Kiltimagh", "An Cnoc": "Knock", "Clár Chlainne Mhuiris": "Claremorris",
    "Baile an Róba": "Ballinrobe", "Bellavary": "Ballyvary"
  },

  // FORM: paste a Web3Forms access key here (free at web3forms.com, tied to Sean's email).
  // While this is empty, pressing Send opens WhatsApp with the enquiry typed out instead.
  web3formsKey: ""
};


(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehaviour = reduced ? "auto" : "smooth";
  const isPlaceholder = (v) => !v || /^\[.*\]$/.test(String(v).trim());
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const restartAnim = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  /* ============ APPLY CONFIG ============ */
  $$("[data-config]").forEach((el) => {
    const val = CONFIG[el.dataset.config];
    if (val === undefined) return;
    el.textContent = val;
    el.classList.toggle("todo", isPlaceholder(val));
  });

  const hrefFor = (type, el) => {
    if (type === "tel") return "tel:" + CONFIG.phoneTel;
    if (type === "whatsapp") return waLink(el.dataset.waText);
    if (type === "email") return isPlaceholder(CONFIG.email) ? null : "mailto:" + CONFIG.email;
    if (type === "facebook") return isPlaceholder(CONFIG.facebookUrl) ? null : CONFIG.facebookUrl;
    if (type === "reviews") return CONFIG.googleReviewsUrl || null;
    return null;
  };
  $$("[data-config-href]").forEach((el) => {
    const type = el.dataset.configHref;
    const href = hrefFor(type, el);
    if (type === "facebook") el.dataset.show = href ? "true" : "false";
    if (href) {
      el.setAttribute("href", href);
    } else {
      // no real value yet, so don't leave a dead link
      el.removeAttribute("href");
      el.removeAttribute("target");
    }
  });

  // Anything marked data-needs="key" stays hidden until that CONFIG value is filled in,
  // so visitors never see a blank like [EMAIL].
  $$("[data-needs]").forEach((el) => {
    el.hidden = isPlaceholder(CONFIG[el.dataset.needs]);
  });

  $("#year").textContent = new Date().getFullYear();

  /* ============ SCROLL LOCK (pop-ups and menu) ============ */
  const lockScroll = (on) => {
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.classList.toggle("no-scroll", on);
    document.body.style.paddingRight = on && sbw > 0 ? sbw + "px" : "";
  };

  /* ============ IMAGE PLACEHOLDERS ============
     Each <figure class="ph" data-img="images/..."> tries to load its photo.
     If the file is there, the photo fades in over the placeholder.
     If it isn't, the placeholder stays. Just upload the file with the right name. */
  $$(".ph[data-img]").forEach((fig) => {
    const src = fig.dataset.img;
    if (!src) return;
    const img = document.createElement("img");
    img.alt = fig.dataset.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    if (fig.dataset.pos) img.style.objectPosition = fig.dataset.pos;
    img.addEventListener("load", () => {
      fig.classList.add("has-img");
      // photos outside the before/after sliders can be opened larger
      if (!fig.closest(".ba")) {
        fig.classList.add("is-zoomable");
        fig.tabIndex = 0;
        fig.setAttribute("role", "button");
        fig.setAttribute("aria-label", "View larger: " + (img.alt || "photo"));
      }
    }, { once: true });
    img.addEventListener("error", () => img.remove(), { once: true });
    img.src = src;
    fig.prepend(img);
  });

  /* ============ SCROLL-LINKED BITS (one rAF-throttled loop) ============ */
  const header = $("#siteHeader");
  const scrollBar = $("#scrollBar");
  const hero = $("#hero");
  const mobileBar = $("#mobileBar");
  const waFloat = $("#waFloat");
  const steps = $("#steps");
  const stepsFill = $("#stepsFill");
  const contact = $("#contact");
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 20);
    scrollBar.style.transform = `scaleX(${docH > 0 ? clamp(y / docH, 0, 1) : 0})`;

    // show the call bar and WhatsApp button once past the hero, hide them over the contact form
    const pastHero = y > hero.offsetHeight * 0.65;
    const cr = contact.getBoundingClientRect();
    const overContact = cr.top < window.innerHeight * 0.6 && cr.bottom > window.innerHeight * 0.4;
    mobileBar.classList.toggle("is-shown", pastHero && !overContact);
    waFloat.classList.toggle("is-shown", pastHero && !overContact);

    if (steps && stepsFill) {
      const r = steps.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.75 - r.top) / (r.height || 1), 0, 1);
      stepsFill.style.transform = `scaleX(${p})`;
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ============ ACTIVE NAV LINK ============ */
  const navLinks = $$(".nav-link");
  const navTargets = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navTargets.forEach((t) => navIO.observe(t));
  }

  /* ============ REVEAL ON SCROLL ============ */
  $$("[data-stagger]").forEach((group) => {
    $$("[data-reveal]", group).forEach((el, i) => el.style.setProperty("--d", (i * 0.07).toFixed(2) + "s"));
  });
  const revealEls = $$("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ============ MOBILE MENU ============ */
  const menu = $("#mobileMenu");
  const menuToggle = $("#menuToggle");
  const closeMenu = () => { if (menu.open) menu.close(); };
  menuToggle.addEventListener("click", () => {
    menu.showModal();
    menuToggle.setAttribute("aria-expanded", "true");
    lockScroll(true);
  });
  menu.addEventListener("close", () => { menuToggle.setAttribute("aria-expanded", "false"); lockScroll(false); });
  $("#mobileMenuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", (e) => {
    if (e.target === menu) closeMenu();             // click on the backdrop
    if (e.target.closest("a[href^='#']")) closeMenu(); // the link then scrolls as normal
  });

  /* ============ FORM PREFILL ============
     Any link with data-select (and optional data-message) fills in the quote form as it scrolls there. */
  const form = $("#quoteForm");
  const serviceSelect = $("#serviceSelect");
  const messageBox = $("#fMessage");
  const prefill = (select, message) => {
    if (select && [...serviceSelect.options].some((o) => o.value === select)) {
      serviceSelect.value = select;
      serviceSelect.closest(".field").classList.remove("has-error");
      $("#fServiceErr").textContent = "";
    }
    if (message && !messageBox.value.includes(message.trim())) {
      messageBox.value = (message + messageBox.value).trimStart();
    }
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-select], [data-message]");
    if (!a || !a.matches("a[href='#contact']")) return;
    prefill(a.dataset.select, a.dataset.message);
  });

  /* ============ "DOES THIS SOUND FAMILIAR?" ============ */
  const symptomInputs = $$(".symptoms input");
  const symptomCount = $("#symptomCount");
  const familiarBook = $("#familiarBook");
  const familiarPhoto = $("#familiarPhoto");
  const updateSymptoms = () => {
    const ticked = symptomInputs.filter((i) => i.checked).map((i) => i.value);
    const n = ticked.length;
    symptomCount.textContent = n === 0 ? "" :
      n === 1 ? "1 ticked. Worth getting Sean to have a look." :
      `${n} ticked. Sean can look at them all in one visit.`;
    familiarBook.dataset.message = n ? `I've noticed: ${ticked.join(", ").toLowerCase()}. ` : "";
    familiarPhoto.href = waLink(n
      ? `Hi Sean, I've noticed: ${ticked.join(", ").toLowerCase()}. Here's a photo.`
      : familiarPhoto.dataset.waText);
  };
  symptomInputs.forEach((i) => i.addEventListener("change", updateSymptoms));

  /* ============ HOME HEALTH CHECK ============ */
  const LEVELS = { urgent: "Don't leave it", soon: "Sort it soon", watch: "Book it when it suits" };
  const CHECK = {
    roof: { label: "Roof", items: [
      { name: "Moss growing on the roof", level: "soon", select: "Roof cleaning and moss removal", open: "roofclean", more: "More on Roof Cleaning",
        cause: "Mayo's mild, damp air suits moss perfectly, especially on north facing slopes and roofs under trees. It holds water against the roof and creeps under the edges of slates and tiles.",
        fix: "Clear the moss off the roof, clean out the gutters underneath, and check for slipped or cracked slates while he's up there.",
        tip: "Look at the gutters. Clumps of moss sitting in them usually means there's plenty more up on the roof." },
      { name: "A slate slipped, cracked or missing", level: "urgent", select: "Roof repair", open: "repairs", more: "More on Roof Repairs",
        cause: "Usually wind. Storms lift slates and tiles, and on older slate roofs the nails holding them rust through with age, so slates start to slide.",
        fix: "Replace or refix the slate, check the felt underneath is dry, and look over the slates around it, because the next storm goes for the same spot.",
        tip: "After a storm, check the ground and the gutters for bits of broken slate. Take a photo of the roof from the ground and WhatsApp it to Sean." },
      { name: "A damp patch on a ceiling upstairs", level: "urgent", select: "Storm damage or a leak", open: "repairs", more: "More on Roof Repairs",
        cause: "Water getting in at the roof: a slipped slate, a cracked ridge tile, the flashing around a chimney or roof window, or a blocked gutter backing up. The stain isn't always right under where it gets in.",
        fix: "Trace the leak back to where it starts, from outside and from the attic, and fix that, not just the spot where it shows.",
        tip: "Put a bucket under any drip. If you can get into the attic safely, have a look with a torch while it's raining and note where it's wet." },
      { name: "Ridge tiles loose or the mortar crumbling", level: "soon", select: "Roof repair", open: "repairs", more: "More on Roof Repairs",
        cause: "The mortar holding ridge tiles in place weathers away over the years, and loose ridge tiles are one of the first things a storm will lift.",
        fix: "Look at the ridge up close and refix any loose or cracked tiles before they come down.",
        tip: "Look along the top of the roof from across the road. Gaps, missing mortar or a tile sitting crooked are worth a photo." }
    ]},
    gutters: { label: "Gutters", items: [
      { name: "Gutters spilling over when it rains", level: "soon", select: "Gutter cleaning", open: "gutters", more: "More on Gutter Cleaning",
        cause: "A blockage. Leaves, moss off the roof and silt build up until the water can't get to the downpipe, so it spills over the front instead.",
        fix: "Clear out the gutters and downpipes, run water through to check it flows, and point out any joints or brackets that need attention.",
        tip: "Watch them during a heavy shower. Water pouring over the front edge, or nothing coming out of the downpipe, tells you where the blockage is." },
      { name: "Grass or weeds growing out of the gutter", level: "soon", select: "Gutter cleaning", open: "gutters", more: "More on Gutter Cleaning",
        cause: "Silt and moss have built up enough to grow things in. It's a sure sign the gutter hasn't been cleared in a good while.",
        fix: "Clear the gutter right out, roots and all, and check the downpipe isn't blocked too.",
        tip: "Look along the gutter line from the garden. Anything green sticking up over the edge is growing in there." },
      { name: "Dripping at the joints, or a sagging gutter", level: "soon", select: "Gutter cleaning", open: "gutters", more: "More on Gutter Cleaning",
        cause: "Seals at the joints wear out, and a gutter full of wet silt is heavy enough to pull the brackets down. Once it sags, water sits in the dip instead of draining.",
        fix: "Clear the weight out first, then look at the joints and brackets and tell you what needs fixing.",
        tip: "Look for drips at the joints during rain, or a dip in the gutter line from across the road." },
      { name: "A green stain on the wall under the gutter", level: "soon", select: "Gutter cleaning", open: "gutters", more: "More on Gutter Cleaning",
        cause: "Water overflowing from the gutter, or a leaking joint, runs down the same patch of wall every time it rains, and algae grows on it.",
        fix: "Sort the gutter first so the water stops, then wash the wall down so the stain goes too.",
        tip: "Look straight up from the stain. It's almost always under a joint, a corner or the end of a gutter." }
    ]},
    walls: { label: "Walls & paint", items: [
      { name: "Green or black streaks on the render", level: "watch", select: "Power washing", open: "washing", more: "More on Power Washing",
        cause: "Algae. It grows on walls that stay damp, especially on the shady side of the house and under dripping gutters or sills.",
        fix: "Wash the walls down at a pressure that suits the render, and check the gutters above aren't the reason it keeps coming back.",
        tip: "If the streaks start under a gutter or a sill, there's a drip there too. Mention it when you get in touch." },
      { name: "Paint flaking, peeling or faded", level: "soon", select: "Exterior painting", open: "painting", more: "More on Exterior Painting",
        cause: "Weather, mostly. The side of the house that takes the wind and rain always goes first, and paint put on a damp or dirty wall won't hold for long.",
        fix: "Wash the walls, scrape back anything loose, fill the cracks and repaint in a dry spell.",
        tip: "Rub your hand on the wall. If it comes away chalky, the old paint has broken down and needs a proper wash before anything goes on." },
      { name: "Sills and fascias looking tired", level: "watch", select: "Exterior painting", open: "painting", more: "More on Exterior Painting",
        cause: "They catch more weather than the walls do, and dirt and algae collect along the edges.",
        fix: "Clean them down, and paint the ones that need it, ideally at the same time as the walls.",
        tip: "Doing the walls and the sills in one go saves putting the ladders up twice." },
      { name: "Damp on the inside of an outside wall", level: "soon", select: "Not sure yet", open: "gutters", more: "More on Gutter Cleaning",
        cause: "If it's high up, or under a gutter or downpipe, water from outside is the first suspect: a blocked gutter, a leaking joint or a cracked downpipe.",
        fix: "Check the gutters, downpipes and the wall outside, and sort whatever's letting the water at it. If it isn't coming from outside, he'll tell you straight.",
        tip: "Notice whether it gets worse after heavy rain. If it does, it's very likely coming from outside." }
    ]},
    ground: { label: "Driveway & patio", items: [
      { name: "Patio green and slippy", level: "soon", select: "Power washing", open: "washing", more: "More on Power Washing",
        cause: "Algae and moss grow fast on paving that stays damp and shaded, and in the wet it can be as slippy as ice.",
        fix: "Power wash the patio and clear the joints, so it's safe to walk on again.",
        tip: "Take care on it in the wet until it's done, especially on steps." },
      { name: "Moss and weeds between the paving", level: "watch", select: "Power washing", open: "washing", more: "More on Power Washing",
        cause: "Dirt settles in the joints between slabs and blocks, and moss and weeds take root in it.",
        fix: "Wash them out of the joints along with the rest of the dirt.",
        tip: "If the joints are emptying out, mention it. Paving needs something in the joints to stay solid." },
      { name: "Driveway dark, dirty and stained", level: "watch", select: "Power washing", open: "washing", more: "More on Power Washing",
        cause: "Years of weather, tyre marks and algae build up until the driveway looks a few shades darker than it started.",
        fix: "Power wash it back to its own colour, with the pressure set for the surface, whether it's concrete, cobble lock or tarmac.",
        tip: "Look at a corner that never gets walked or driven on. That's roughly the colour it'll come back to." }
    ]}
  };

  const zoneTabs = $$(".zone-tab");
  const hotspots = $$(".hotspot");
  const zonePaths = $$(".ch-zones path");
  const symptomOpts = $("#symptomOpts");
  const reportInner = $("#reportInner");
  const R = {
    tag: $("#reportTag"), zone: $("#reportZone"), title: $("#reportTitle"),
    cause: $("#reportCause"), fix: $("#reportFix"), tip: $("#reportTip"),
    cta: $("#reportCta"), more: $("#reportMore")
  };
  let currentZone = "roof";

  const showReport = (zone, idx, animate) => {
    const item = CHECK[zone].items[idx];
    $$(".sym-opt", symptomOpts).forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    R.tag.textContent = LEVELS[item.level];
    R.tag.dataset.level = item.level;
    R.zone.textContent = CHECK[zone].label;
    R.title.textContent = item.name;
    R.cause.textContent = item.cause;
    R.fix.textContent = item.fix;
    R.tip.textContent = item.tip;
    R.cta.dataset.select = item.select;
    R.cta.dataset.message = `Home check: ${item.name}. `;
    R.more.dataset.open = item.open;
    R.more.setAttribute("href", "#service-" + item.open);
    R.more.firstChild.textContent = item.more + " ";
    if (animate && !reduced) restartAnim(reportInner, "is-swapping");
  };

  const setZone = (zone, animate = true) => {
    currentZone = zone;
    zoneTabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.zone === zone)));
    hotspots.forEach((h) => h.classList.toggle("is-on", h.dataset.zone === zone));
    zonePaths.forEach((p) => p.classList.toggle("is-on", p.dataset.zone === zone));
    symptomOpts.innerHTML = "";
    CHECK[zone].items.forEach((item, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sym-opt";
      b.textContent = item.name;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => showReport(currentZone, i, true));
      symptomOpts.append(b);
    });
    if (animate && !reduced) restartAnim(symptomOpts, "is-swapping");
    showReport(zone, 0, animate);
  };
  zoneTabs.forEach((t) => t.addEventListener("click", () => setZone(t.dataset.zone)));
  hotspots.forEach((h) => h.addEventListener("click", () => setZone(h.dataset.zone)));
  setZone("roof", false);

  /* ============ WHEN TO BOOK ============ */
  const TYPES = {
    storm:   { label: "Storm checks",       select: "Roof repair",                    cta: "Book a Roof Check",
               urgency: "It's storm season. If a slate has moved, get it seen to before the next one comes through." },
    roof:    { label: "Roof cleaning",      select: "Roof cleaning and moss removal", cta: "Book a Roof Clean",
               urgency: "Roof cleaning books up once the weather settles. Get your name down early." },
    paint:   { label: "Painting & washing", select: "Exterior painting",              cta: "Book Painting or Washing",
               urgency: "The dry weeks for painting and power washing fill up first. Get your name down now." },
    gutters: { label: "Gutter clearing",    select: "Gutter cleaning",                cta: "Book Gutter Cleaning",
               urgency: "Gutters fill up fastest once the leaves come down. Get your name down before the worst of the winter." }
  };
  const MONTHS = [
    { s: "Jan", name: "January",   type: "storm",   text: "Storm season. After a storm, look at the roof from the ground for slipped slates or anything sitting crooked, and get it fixed before the next one." },
    { s: "Feb", name: "February",  type: "storm",   text: "Still storm season. It's also a good time to get your roof clean and summer painting booked in, before the better weather brings everyone out." },
    { s: "Mar", name: "March",     type: "roof",    text: "The worst of the storms are usually over, so it's a good time to get the winter's moss cleared off the roof, and the gutters under it." },
    { s: "Apr", name: "April",     type: "roof",    text: "Drier spells make roof cleaning easier. Book your summer painting now, before the dry weeks fill up." },
    { s: "May", name: "May",       type: "paint",   text: "Painting and power washing season starts. The walls dry out properly, and the patio is ready for the summer." },
    { s: "Jun", name: "June",      type: "paint",   text: "Long, dry days. The best time of year for exterior painting, and for washing walls, driveways and patios." },
    { s: "Jul", name: "July",      type: "paint",   text: "Peak painting weather. If the outside of the house needs a coat, this is when it goes on best." },
    { s: "Aug", name: "August",    type: "paint",   text: "Still good painting weather. Get the walls done while there's a run of dry days to be had." },
    { s: "Sep", name: "September", type: "roof",    text: "Before the autumn storms, get the roof looked at and the moss cleared, so it goes into the winter in good shape." },
    { s: "Oct", name: "October",   type: "storm",   text: "Last chance for a roof check before the winter storms. Get anything loose fixed now, not in the middle of a gale." },
    { s: "Nov", name: "November",  type: "gutters", text: "The leaves are coming down. Once the trees are bare, get the gutters and downpipes cleared." },
    { s: "Dec", name: "December",  type: "gutters", text: "The leaves are down, so it's the time to get the gutters cleared before the worst of the winter rain." }
  ];
  const nowMonth = new Date().getMonth();
  const seasonBar = $("#seasonBar");
  const seasonInner = $("#seasonInner");
  const seasonNow = $("#seasonNow");
  const seasonTitle = $("#seasonTitle");
  const seasonText = $("#seasonText");
  const seasonCta = $("#seasonCta");
  const showMonth = (i, animate) => {
    const m = MONTHS[i];
    const t = TYPES[m.type];
    $$(".month", seasonBar).forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    seasonNow.textContent = t.label;
    seasonNow.dataset.type = m.type;
    seasonTitle.textContent = m.name + (i === nowMonth ? " (this month)" : "");
    seasonText.textContent = m.text;
    seasonCta.dataset.select = t.select;
    seasonCta.firstChild.textContent = t.cta + " ";
    if (animate && !reduced) restartAnim(seasonInner, "is-swapping");
  };
  MONTHS.forEach((m, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "month" + (i === nowMonth ? " is-now" : "");
    b.dataset.type = m.type;
    b.textContent = m.s;
    b.setAttribute("aria-label", `${m.name}: ${TYPES[m.type].label}`);
    b.addEventListener("click", () => showMonth(i, true));
    seasonBar.append(b);
  });
  showMonth(nowMonth, false);
  $("#urgencyNote").textContent = TYPES[MONTHS[nowMonth].type].urgency;

  /* ============ ACCORDIONS (FAQ and inside the service pop-up) ============ */
  document.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.closest(".faq-item");
    const open = q.getAttribute("aria-expanded") !== "true";
    q.setAttribute("aria-expanded", String(open));
    item.classList.toggle("is-open", open);
  });

  /* ============ SERVICE POP-UP ============ */
  const modal = $("#svcModal");
  const details = $$(".svc-store .svc-detail");
  const order = details.map((d) => d.dataset.service);
  const smTag = $("#smTag"), smTitle = $("#smTitle"), smBody = $("#smBody"), smQuote = $("#smQuote");
  const smPrevName = $("#smPrevName"), smNextName = $("#smNextName");
  let currentSvc = 0;

  const fillModal = (i) => {
    currentSvc = (i + order.length) % order.length;
    const d = details[currentSvc];
    smTag.textContent = d.dataset.tag;
    smTitle.textContent = d.dataset.title;
    smBody.innerHTML = d.innerHTML;
    smBody.scrollTop = 0;
    smQuote.dataset.select = d.dataset.select;
    smPrevName.textContent = details[(currentSvc - 1 + order.length) % order.length].dataset.title;
    smNextName.textContent = details[(currentSvc + 1) % order.length].dataset.title;
  };
  const openService = (key) => {
    const i = order.indexOf(key);
    if (i < 0) return;
    fillModal(i);
    if (!modal.open) { modal.showModal(); lockScroll(true); }
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open]");
    if (!t) return;
    e.preventDefault();
    openService(t.dataset.open);
  });
  $("#smClose").addEventListener("click", () => modal.close());
  modal.addEventListener("close", () => lockScroll(false));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  $("#smPrev").addEventListener("click", () => fillModal(currentSvc - 1));
  $("#smNext").addEventListener("click", () => fillModal(currentSvc + 1));
  smQuote.addEventListener("click", (e) => {
    e.preventDefault();
    prefill(smQuote.dataset.select);
    modal.close();
    contact.scrollIntoView({ behavior: scrollBehaviour });
  });
  // links like #service-gutters open the matching pop-up
  if (/^#service-/.test(location.hash)) openService(location.hash.replace("#service-", ""));

  /* ============ BEFORE & AFTER SLIDERS ============ */
  $$(".ba").forEach((ba) => {
    const range = $(".ba-range", ba);
    const set = () => ba.style.setProperty("--pos", range.value + "%");
    range.addEventListener("input", set);
    set();
  });

  /* ============ PHOTO VIEWER ============ */
  const lightbox = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCaption = $("#lbCaption");
  const openLightbox = (fig) => {
    const img = $("img", fig);
    if (!img) return;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
    lightbox.showModal();
    lockScroll(true);
  };
  document.addEventListener("click", (e) => {
    const fig = e.target.closest(".ph.is-zoomable");
    if (fig) openLightbox(fig);
  });
  document.addEventListener("keydown", (e) => {
    const fig = e.target.closest && e.target.closest(".ph.is-zoomable");
    if (fig && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(fig); }
  });
  $("#lbClose").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("close", () => lockScroll(false));

  /* ============ AREA CHECKER ============ */
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/\b(co\.?|county)\s+mayo\b/g, "").replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  const townIndex = [];
  Object.entries(CONFIG.areas).forEach(([region, a]) => a.towns.forEach((t) => townIndex.push({ key: norm(t), town: t, region })));
  Object.entries(CONFIG.townAliases).forEach(([alias, t]) => {
    const hit = townIndex.find((x) => x.town === t);
    if (hit) townIndex.push({ key: norm(alias), town: t, region: hit.region });
  });
  const datalist = $("#townList");
  townIndex.filter((x, i, arr) => arr.findIndex((y) => y.town === x.town) === i)
    .forEach((x) => { const o = document.createElement("option"); o.value = x.town; datalist.append(o); });

  const areaTabs = $$(".area-tab");
  const areaChips = $("#areaChips");
  const hubTowns = $$("#hubTowns g");
  const areaResult = $("#areaResult");
  const showRegion = (region, highlight, animate = true) => {
    areaTabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.region === region)));
    hubTowns.forEach((g) => g.classList.toggle("is-on", g.dataset.region === region));
    areaChips.innerHTML = "";
    CONFIG.areas[region].towns.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      if (t === highlight) li.className = "is-match";
      areaChips.append(li);
    });
    if (animate && !reduced) restartAnim(areaChips, "is-swapping");
  };
  areaTabs.forEach((t) => t.addEventListener("click", () => showRegion(t.dataset.region)));
  showRegion("castlebar", null, false);

  $("#areaSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = $("#areaInput").value.trim();
    const q = norm(raw);
    areaResult.className = "area-result";
    if (!q) { areaResult.textContent = "Type your town or village to check."; return; }
    const hit = townIndex.find((x) => x.key === q) || (q.length >= 3 && townIndex.find((x) => x.key.startsWith(q)));
    if (hit) {
      areaResult.classList.add("is-yes");
      areaResult.textContent = `Yes, Sean covers ${hit.town}. It's on the ${CONFIG.areas[hit.region].label} list.`;
      showRegion(hit.region, hit.town);
    } else {
      areaResult.classList.add("is-no");
      areaResult.innerHTML = "";
      areaResult.append(`${raw} isn't on the list, but Sean may still get to you. `);
      const a = document.createElement("a");
      a.href = "tel:" + CONFIG.phoneTel;
      a.textContent = "Give him a ring and ask.";
      areaResult.append(a);
    }
  });

  /* ============ QUOTE FORM ============ */
  const formStatus = $("#formStatus");
  const formSuccess = $("#formSuccess");
  const formSubmit = $("#formSubmit");
  const submitLabel = formSubmit.innerHTML;
  const fields = {
    name:    { el: $("#fName"),  err: $("#fNameErr"),    test: (v) => v.length > 1,                      msg: "Please add your name." },
    phone:   { el: $("#fPhone"), err: $("#fPhoneErr"),   test: (v) => v.replace(/\D/g, "").length >= 7, msg: "Please add a phone number Sean can reach you on." },
    town:    { el: $("#fTown"),  err: $("#fTownErr"),    test: (v) => v.length > 1,                      msg: "Which town or village is the house in?" },
    service: { el: serviceSelect, err: $("#fServiceErr"), test: (v) => v.length > 0,                     msg: "Pick the closest one, or \"Not sure yet\"." }
  };
  const validate = (f) => {
    const ok = f.test(f.el.value.trim());
    f.el.closest(".field").classList.toggle("has-error", !ok);
    f.el.setAttribute("aria-invalid", String(!ok));
    f.err.textContent = ok ? "" : f.msg;
    return ok;
  };
  Object.values(fields).forEach((f) => {
    f.el.addEventListener("blur", () => { if (f.el.value) validate(f); });
    f.el.addEventListener("input", () => { if (f.el.closest(".field").classList.contains("has-error")) validate(f); });
  });

  const showSuccess = (title, html) => {
    $("#fsTitle").textContent = title;
    if (html) $("#fsText").innerHTML = html;
    formSuccess.hidden = false;
    $("#formAgain").focus();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "";
    const results = Object.values(fields).map(validate);
    if (results.includes(false)) {
      Object.values(fields).find((f) => f.el.getAttribute("aria-invalid") === "true").el.focus();
      return;
    }
    if (form.botcheck.checked) { showSuccess("Thanks, that's with Sean."); return; }

    const data = {
      name: fields.name.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      town: fields.town.el.value.trim(),
      service: serviceSelect.value,
      message: messageBox.value.trim()
    };

    // No form service connected yet: hand the enquiry to WhatsApp, typed out and ready to send.
    if (!CONFIG.web3formsKey) {
      const need = data.service === "Not sure yet"
        ? "I'm not sure yet what it needs."
        : `I'm looking for: ${data.service.toLowerCase()}.`;
      const text = `Hi Sean, I'm ${data.name} in ${data.town}. ${need}` +
        (data.message ? `\n\n${data.message}` : "") + `\n\nMy number is ${data.phone}.`;
      window.open(waLink(text), "_blank", "noopener");
      showSuccess("Nearly there.",
        `WhatsApp has opened with your message typed out. Press send and it's with Sean. If it didn't open, ring <a href="tel:${CONFIG.phoneTel}">${CONFIG.phoneDisplay}</a>.`);
      return;
    }

    formSubmit.disabled = true;
    formSubmit.textContent = "Sending…";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: CONFIG.web3formsKey,
        subject: `New enquiry from your website: ${data.service} in ${data.town}`,
        from_name: `${CONFIG.businessName} website`,
        ...data
      })
    })
      .then((r) => r.json())
      .then((json) => {
        if (!json.success) throw new Error(json.message || "Send failed");
        showSuccess("Thanks, that's with Sean.");
      })
      .catch(() => {
        formStatus.innerHTML = `Sorry, that didn't send. Please ring <a href="tel:${CONFIG.phoneTel}">${CONFIG.phoneDisplay}</a> or <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp Sean</a>.`;
      })
      .finally(() => { formSubmit.disabled = false; formSubmit.innerHTML = submitLabel; });
  });

  $("#formAgain").addEventListener("click", () => {
    form.reset();
    Object.values(fields).forEach((f) => { f.el.closest(".field").classList.remove("has-error"); f.el.removeAttribute("aria-invalid"); f.err.textContent = ""; });
    formSuccess.hidden = true;
    fields.name.el.focus();
  });
})();
