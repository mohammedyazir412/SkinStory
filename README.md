# Skin Story Aesthetic Clinic Website

This is a high-end static website for Skin Story Aesthetic Clinic, built with Next.js, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Framework:** Next.js
- **Styling:** Tailwind CSS (v4)
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

1. Navigate to the project directory:
   ```bash
   cd skin-story
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure
- `app/layout.tsx`: Configures Fonts (Playfair Display, Inter) and global metadata.
- `app/globals.css`: Tailwind v4 Theme configuration (Gold Gradients, Cream backgrounds).
- `app/components/`:
  - `Hero.tsx`: Main landing section with animations.
  - `ServiceGrid.tsx`: Overview of services (Skin, Hair, Laser, Academy).
  - `About.tsx`: Dr. Shanmuga Priya's bio.
  - `CTA.tsx`: Booking call-to-action.
  - `Contact.tsx`: Map and contact details.
  - `Navbar.tsx` & `Footer.tsx`: Navigation and footer.

## Customization
- **Colors:** Defined in `app/globals.css`.
- **Images:** Using Unsplash placeholders. Update `next.config.ts` if using other external domains.
- **Logo:** Located at `public/logo.jpg`.
