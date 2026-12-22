# Private resort website sample

**Live:** https://sye-dev.github.io/resort-sample-site/

A one-page website for a private resort in Laguna. Guests see photos, rooms, rates and open dates, then send the owner one ready-written message on Viber or by text. "Casa Muestra" is a made-up resort; the photos are from Unsplash.

![Top of the resort sample site](docs/screenshot.jpg)

## What it does

- **Open-dates calendar:** each date shows as available, few slots or booked. Tapping a free date puts it in the inquiry message.
- **Inquiry builder:** the guest picks day tour, overnight or 22 hours, adds the group size, and the site writes the message. "Send by text" opens their SMS app; "Viber" copies the message and opens Viber.
- **Works on phones first:** most guests find a resort on Facebook from their phone, so the layout, buttons and photo sizes are built for that.
- **No backend:** nothing to host or pay for besides the domain. The owner still confirms every booking personally.

## Using it for a real resort

Everything a resort owner would change is in the `CONFIG` block at the top of `script.js`:

- name, location, phone and Viber number
- rooms, amenities, rates, house rules and FAQ
- `availability`: one line per date, `"booked"` or `"few"`. Dates not listed show as available.
- `sampleAvailability`: `true` fills made-up dates for demos. Set it to `false` for a real resort.
- `availabilityUpdated`: for example `"Jan 5"` shows "Updated Jan 5" under the calendar.

## Run it locally

No build step. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## Built with

HTML, CSS and plain JavaScript. Hosted on GitHub Pages.
