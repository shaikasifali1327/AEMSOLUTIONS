# Design Specifications and Documentation

## 1. Style Guide

### Typography
- **Primary Font:** Inter (Sans-Serif)
  - Values: 300 (Light), 400 (Regular), 600 (Semi-bold), 800 (Extra-bold)
- **Headings (h1, h2, h3):** Inter 800
  - Tight tracking (`letter-spacing: -1px` to `-2px`)
- **Body Text:** Inter 400, Size 1.1rem
- **Small Caps/Tags:** Inter 600 (uppercase, `letter-spacing: 2px`)

### Colors
- **Background ($color-bg):** `#111111` (Dark Charcoal)
  - High contrast for minimal aesthetic.
- **Secondary Background ($color-bg-secondary):** `#1a1a1a` 
  - Used for cards, inputs, and form backgrounds.
- **Primary Text ($color-text):** `#f0f0f0` (Off-white)
  - Easy on the eyes.
- **Secondary Text ($color-text-muted):** `#888888` (Mid-grey)
  - Used for descriptors and paragraphs to establish visual hierarchy.
- **Accent Color ($color-accent):** `#00f0ff` (Electric Blue)
  - Used sparingly for Links, Call To Action Buttons (CTAs), Highlights, and Focus states.

### Spacing & Layout
- **Container Maximum Width:** `1200px` for readability.
- **Vertical Navigation:** Fixed `280px` Sidebar on desktops. 
  - Collapses to top hamburger menu / horizontal bar on mobile.
- **Micro-Animations:** Use subtle and fast translations `0.2s ease` for hovers, and `0.6s cubic-bezier(0.16, 1, 0.3, 1)` for page entrances on scroll.

---

## 2. AEM Installation & Authoring Guide

### Deployment Instructions (AEM as a Cloud Service)
1. **Clone Repository:** Clone the created Git repository for this project.
2. **Build Project:** Navigate to the root folder (where the parent `pom.xml` resides) and run:
   ```bash
   mvn clean install -PautoInstallSinglePackage
   ```
3. **Verify Installation:** Access your local AEM instance via `http://localhost:4502/aem/start.html` and verify the components appear in your editable templates under `Agency Components`.

### How to Author Content
- **Hero Component:** Click the Wrench icon to open the dialog. You can change the "Main Heading", "Highlighted Word" (styled as Accent Color), "Subtitle Content" and "Button Text/Link".
- **Team Member Component:** Uses multifields. Add an Authorable node. Upload an avatar to the `image` tab. Add `Sk. Asif Ali`, `S. Enosh`, and `S. Manikanta` filling out their distinct roles. Add contact arrays (`tel` and `mailto`) for specific members to render their specific contact list.
- **Contact Form Component:** Form submission URL and action types (such as sending an email or storing nodes) can be configured within AEM Forms integration. A honeypot field is invisible to regular users but prevents generic script spam without resorting to ReCaptcha. 

### Contact Detail Updates
- **Global Editing:** The company phone strings and emails can be configured via a localized "Experience Fragment" or "Header/Footer configuration."
- If using Experience Fragments, update them via `Navigation > Experience Fragments > Agency Contact Folder`.

---

## 3. SEO, Performance & Accessibility

### Performance Profile
- **JavaScript Footprint:** Extremely small (< 10KB total), purely handling Intersection Observers and semantic form behaviors. No heavy frameworks (React/Vue) were forced so the baseline rendering speeds are incredibly fast. Framework-less designs allow AEM HTL (Sightly) to resolve instantlyサーバーサイド without heavy hydration costs.
- **CSS Strategy:** `styles.css` is built without bulky utility-libraries (like Tailwind or Bootstrap). Critical CSS rendering targets ~200 KB budgets without breaking a sweat.

### Accessibility Notes
- Semantic structure using `<main>`, `<aside>`, `<section>`, `<article>`, and `<nav>`.
- Forms possess explicit `<label>` bindings using the `for` and `id` properties. 
- Input fields enforce HTML5 `required` properties coupled with proper input types (`type="email"`, `type="tel"`). 
- Hover contrast on the Electric Blue accent color passes standard AAA WCAG contrast metrics over dark backgrounds (`#111111`).

### SEO Profile
- `index.html` leverages Organization and Person Schema JSON-LD blocks to provide search engines exact team context and phone references upfront.
- Canonical Links and Open Graph (OG) tags have been injected into `<head>`.
- Responsive structural scaling guarantees there is no Layout Shift (CLS) preserving key Core Web Vital metrics.
