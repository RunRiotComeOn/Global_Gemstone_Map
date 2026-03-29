<div align="center">
<img width="1200" height="475" alt="Global Gemstone Map banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Global Gemstone Map

Global Gemstone Map is an immersive editorial-style web experience that turns gemstone knowledge into a navigable world atlas. Instead of presenting gems as a flat catalog, the project places each origin on a living 3D globe so users can explore mineral geography through motion, atmosphere, and layered storytelling.

## Design Concept

The experience is designed around the idea that gemstones feel more meaningful when they are tied to place. The interface combines a dark, cinematic environment with luminous gem markers to create contrast between the earth at night and the precious materials scattered across it.

The visual direction focuses on:

- A museum-like presentation with a restrained dark palette
- Bright gemstone accents that make each material feel distinct
- Motion-led exploration instead of static browsing
- A balance between scientific information and poetic storytelling

## Experience Goals

The product is meant to feel exploratory first and informational second. Users are invited to rotate the globe, discover glowing production points, and then move into a focused reading mode once a gemstone is selected.

Key goals of the interaction design:

- Encourage curiosity through spatial discovery
- Make gemstone origins easier to remember by linking them to geography
- Support both fast scanning and deeper reading
- Keep the interface approachable for both Chinese and English readers

## Interface Structure

The application is organized into three main layers that work together on a single screen.

### 1. Globe Exploration Layer

The 3D globe is the primary canvas. It uses a night-earth texture, atmospheric background imagery, and animated rings to make gemstone origins feel alive rather than pinned to a static map.

Design choices in this layer include:

- Auto-rotation to create a sense of ambient motion
- Hover-aware interaction that pauses rotation during inspection
- Custom 3D gem-like markers instead of generic map pins
- Focus transitions that fly the camera toward a selected origin

### 2. Filtering Layer

The filtering system helps users move from open-ended exploration to intentional comparison. Filters are grouped by color, rarity, composition, and symbolism, which reflects both material properties and cultural meaning.

This layer is designed to:

- Keep the default interface visually clean
- Reveal complexity only when the user asks for it
- Show active filter count at a glance
- Connect selection directly to visible changes on the globe

### 3. Story Detail Layer

When a gemstone is selected, a side panel slides in and shifts the experience from navigation to reading. The panel combines quick metadata badges with longer descriptive sections such as basic information, name origin, story, and major production regions.

This reading view is intended to feel:

- Focused and immersive
- Rich in narrative texture
- Easy to scan despite dense content
- Visually tied to the selected gemstone through accent color

## Visual Language

The project uses contrast as its main design tool. Dark glassmorphism surfaces, soft borders, and blurred overlays create a premium frame for the brighter gemstone colors.

Some notable visual patterns:

- Frosted panels layered over a deep black background
- Serif display typography for titles and a clean sans-serif for interface text
- Rounded controls and soft shadows to keep the UI polished
- A special iridescent treatment for opal to make it feel unique

## Motion and Interaction

Motion is not decorative here; it helps define state and attention. The globe rotation creates ambient energy, expanding rings draw attention to active origins, and sliding panels clarify when the user has moved into a deeper detail mode.

The motion system supports:

- Discovery through continuous world movement
- Smooth focus transitions when selecting origins
- Clear panel entrance and exit behavior
- Better spatial memory during exploration

## Content Design

The content model is intentionally hybrid. Each gemstone includes factual attributes such as rarity and composition, but it also includes symbolic meaning, naming history, and short narrative framing. This gives the interface a more editorial and culturally aware tone than a standard data dashboard.

The bilingual structure also allows the project to serve as both an interactive exhibit and a learning tool for different audiences.

## Technology

The project is built with:

- React
- TypeScript
- Vite
- Tailwind CSS
- `react-globe.gl`
- Three.js

GitHub Actions is configured to build and deploy the site automatically to GitHub Pages on every push to `main`.

## Local Development

1. Install dependencies with `npm install`
2. Start the development server with `npm run dev`
3. Build the production version with `npm run build`
