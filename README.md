# Resort website sample v2

Static one-page resort site (cream and night-blue). Open index.html.

New in v2: availability calendar in "Plan your stay". Tapping a free date fills the Viber/text inquiry form.

Edit only the CONFIG block at the top of script.js:
- availability: one line per date, "booked" or "few". Unlisted dates show as Available.
- sampleAvailability: true fills made-up dates for demos. Set false for a real resort.
- availabilityUpdated: e.g. "Jan 5" shows "Updated Jan 5".

No backend: guests still send their inquiry by Viber or text, and the owner confirms.
