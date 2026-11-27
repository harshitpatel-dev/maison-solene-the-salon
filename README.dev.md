# Running the site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` to connect booking and the newsletter, then rebuild.

The booking endpoint receives a `POST` with this JSON and must answer with a 2xx status:

```json
{
  "treatments": [{ "id": "skin-ritual/signature-facial", "name": "Signature Facial", "quantity": 1, "price": 2500, "duration": 60 }],
  "estimatedTotal": 2500,
  "currency": "INR",
  "date": "2026-12-01",
  "time": "14:30",
  "details": { "name": "", "email": "", "phone": "", "notes": "" }
}
```

`date` and `time` are the salon's local time. Prices and availability come from the browser, so the
server must validate everything again, send any confirmation, and protect itself against spam.

| What to change | Where |
| --- | --- |
| Menu, homepage cards and features, address, social links | `lib/content.js` |
| Treatments, prices, durations, bestseller flags | `data/treatments.js` |
| Category copy and images | `data/treatmentCategories.js` |
| Cart behaviour | `context/CartContext.jsx` |
| Booking hours, time slots, closed days | `data/bookingSlots.js` |
| Booking rules and validation | `lib/booking.js` |
| Booking steps and sending | `components/booking/`, `context/BookingContext.jsx` |
| Headings and paragraphs within a section | `components/<Section>.jsx`, `components/treatments/` |
| Colours, fonts, hover effects | `app/globals.css`, `app/layout.jsx` |
| Images | `public/images/` |
| Shared scroll animations | `hooks/useGsapAnimations.js` |

Pages live in `app/(site)/`; its `layout.jsx` supplies the shared header, footer and cart.
Use `components/SmartLink.jsx` for internal links.

The design brief is `readme.md`; progress and open items are in `PLAN.md`.
