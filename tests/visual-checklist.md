# Manual visual acceptance checklist

Use this after starting `npm run dev`.

| Viewport | Checkpoints |
|---|---|
| 1440 × 900 | 0.8 s first copy; 3.6 s second copy; 7.5 s final masked image; 12 s home; first scroll About chapter. |
| 1920 × 1080 | Confirm title remains within its text frame and the clipped visual does not create horizontal overflow. |
| 390 × 844 | Confirm one-column landing / About layout, readable 12–15vw title, skip button, and no horizontal overflow. |

Compare in this order: message sequence → relative type scale → hold length → upward exits → mask reveal → final scroll prompt → first-scroll contrast switch.
