# Shri Tech — Laser Cutting, Printing & Signage Website

A modern, high-performance static website recreated for **Shri Tech** (Udupi's premier fabrication and design workshop). Built completely using vanilla HTML, CSS, and JavaScript.

## Features

- 🌟 **Premium Dark-Mode Aesthetic**: Styled around the workshop's identity with obsidian backgrounds and glowing cyan and orange highlights.
- 📱 **100% Responsive Layout**: Fluidly scales across all screen sizes (mobile, tablet, and desktop). Collapses elements cleanly using a 992px mobile breakpoint to prevent overlaps.
- ⚡ **Aesthetic Intro Preloader**: A centered logo animation with a rotating loading spinner that runs *only on initial website entry* (uses `sessionStorage` to bypass on internal page navigation).
- 🖼️ **Ken Burns Slide Transition**: Homepage hero visual featuring a smooth cross-fade and zoom-out transition for showcase images.
- 💬 **Dynamic Reviews System**: Allows customers to click "Write a Review", rate with an interactive 5-star picker, and submit reviews that persist locally in `localStorage`.
- 📞 **WhatsApp Quote Form Link Compiler**: Auto-compiles dimensions, details, and service choices in the quote form into a pre-filled WhatsApp message.

## Technologies Used

- **HTML5**: Semantic tags for clean structure and search engine optimization.
- **Vanilla CSS3**: Fluid layouts, custom properties (CSS variables), glassmorphism navbar, and keyframe animations.
- **Vanilla JavaScript (ES6)**: DOM events, local storage integration, and transition triggers (zero external framework dependencies).

## Local Development

1. Clone or download this folder.
2. Serve the directory locally:
   ```bash
   npx http-server ./ -p 3000 -c-1
   ```
3. Open `http://localhost:3000` in your web browser.
