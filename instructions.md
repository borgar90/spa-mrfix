2 Clean Universal — One-Product Landing Page

(Copilot Instruction Guide for Next.js + Tailwind)

🧩 Tech Stack

Use:

Next.js 14+ (App Router)

TypeScript

Tailwind CSS

Framer Motion (for subtle fade-in/scroll animations)

Lucide React icons

Stripe Checkout or Vipps / Apple Pay mock buttons for demo

🎨 Design Tokens (Tailwind config)

Add this to your tailwind.config.ts:

extend: {
  colors: {
    brand: {
      green: '#0E472E',
      orange: '#FF6A00',
      light: '#F9FAF9',
    },
  },
  fontFamily: {
    sans: ['Poppins', 'Inter', 'sans-serif'],
  },
  boxShadow: {
    soft: '0 4px 20px rgba(0,0,0,0.08)',
  },
  borderRadius: {
    xl: '1rem',
  },
}

📁 Folder structure
/app
  /page.tsx
  /components
    Header.tsx
    Hero.tsx
    Badges.tsx
    Accessory.tsx
    CheckoutCard.tsx
    Footer.tsx
  /styles/globals.css

🧱 Components overview
Header.tsx

White background, sticky, slight shadow.

Left: orange “2clean” logo SVG.

Right: nav links (Produktinfo, Användning, Köp nu) + cart icon.

Hero.tsx

2-column responsive layout:

Left:

h1 → “Det enda rengöringsmedlet du behöver.”

p → “2 Clean Universal – naturligt, hållbart och otroligt drygt.”

Buttons:

<button class="bg-brand-orange text-white font-semibold px-6 py-3 rounded-xl shadow-soft hover:bg-orange-500 transition">
  Köp nu
</button>
<button class="ml-4 text-brand-green font-medium underline hover:text-brand-orange transition">
  Läs mer
</button>


Right: product image (/public/2clean.png) with soft drop-shadow.

Badges.tsx

Centered 3-column flex:

🌿 100 % naturligt
♻️ Obegränsad hållbarhet
🧼 Otroligt drygt


Small captions, brand green icons.

Accessory.tsx

Flex row:

Left: eco sponge image.

Right: toggle box:

För bästa resultat – använd vår miljövänliga Eco Sponge.
[ ] Lägg till (+39 NOK)


Use React useState to update cart total.

CheckoutCard.tsx

White card with shadow, rounded corners.

2 Clean Universal
Rengörings- & Polermedel | 500 ml
Eco Sponge (tillval)
Total: [dynamic price]
[Slutför köp →]


Add payment logos (Vipps, Stripe, Apple Pay).

Button:

<button class="bg-brand-orange text-white font-semibold w-full py-3 rounded-xl hover:bg-orange-500 transition">
  Slutför köp →
</button>

Footer.tsx

Dark green background, white small text:

© 2025 2 Clean Universal | Miljöcertifierad | Integritetspolicy

✨ Motion effects (Framer Motion)

Fade-in for sections on scroll.

Subtle bounce for CTA buttons.

Hero bottle image floats slightly (y ± 10 px) in a loop.

Example:

<motion.img
  src="/2clean.png"
  animate={{ y: [0, -10, 0] }}
  transition={{ repeat: Infinity, duration: 6 }}
/>

🧠 UX rules for Copilot

The page has only two actions:
→ “Köp nu” scrolls to checkout
→ “Slutför köp” triggers mock checkout modal.

No pop-ups, no separate pages — single-scroll POS flow.

Mobile first, centered content, easy tap zones.

Keep text Swedish and consistent with mockup.

Add simple state:

const [sponge, setSponge] = useState(false)
const total = sponge ? 288 : 249