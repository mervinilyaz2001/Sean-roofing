# Photos

**For now, every file here is an illustration made for the concept** (drawn in the site's
colours, no licences or credits needed). Replace them with Sean's own photos as he sends them:
save the photo over the illustration with the same file name and it appears on the site.
No code changes needed. If a file is missing, a striped placeholder shows instead.

When you swap in a real photo, update its `data-alt` text in `index.html` (they currently
start "Illustration of…").

Use Sean's own photos from real jobs wherever possible. JPG, roughly 1600px on the long side,
under 400 KB each (squoosh.app does this well). Landscape unless it says otherwise.

| File name | Where it shows | What it should show |
|---|---|---|
| `problem-mossy-roof.jpg` | "Does your house have any of these?" (portrait works best) | A mossy roof or a blocked gutter, the "before" look |
| `service-roof-repairs.jpg` | Services: Roof Repairs (large card) | Sean on a roof, replacing or refixing slates |
| `service-roof-cleaning.jpg` | Services: Roof Cleaning & Moss Removal | A roof half cleaned, moss still on one side |
| `service-gutter-cleaning.jpg` | Services: Gutter Cleaning | A gutter full of moss and leaves being cleared |
| `service-power-washing.jpg` | Services: Power Washing | A driveway or patio mid wash, with a clean stripe showing |
| `service-exterior-painting.jpg` | Services: Exterior Painting | A freshly painted house front |
| `about-sean.jpg` | "Why Sean" | Sean himself, with the van or the ladders |
| `before-roof-clean.jpg` + `after-roof-clean.jpg` | Recent work, slider 1 | The same roof before and after cleaning |
| `before-driveway.jpg` + `after-driveway.jpg` | Recent work, slider 2 | The same driveway before and after washing |
| `before-walls.jpg` + `after-walls.jpg` | Recent work, slider 3 | The same wall before and after washing or painting |

**Before and after pairs:** take both from exactly the same spot, at the same zoom, so the
slider lines up. The same file size and shape for both photos in a pair.

To change how a photo is cropped, add `data-pos="center 30%"` (or similar) to its `<figure>`
in `index.html`.
