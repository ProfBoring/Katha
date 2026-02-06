# Katha

A beautiful storytelling platform with an immersive landing page experience.

## Features

- **Video Hero Section**: Full-screen video background that plays once and holds on the last frame
- **Authentication Forms**: Elegant sign-up and login forms with smooth transitions
- **Premium Design**: Beige aesthetic with glassmorphic elements and micro-animations
- **Responsive Layout**: Mobile-first design that works beautifully on all devices
- **Form Validation**: Real-time validation with helpful error messages
- **Accessibility**: Keyboard navigation and screen reader support

## Setup Instructions

### 1. Add Your Video

Place your video file `Katha_intro.mp4` in the `assets/videos/` directory:

```
Katha/
├── assets/
│   └── videos/
│       └── Katha_intro.mp4
├── index.html
├── styles.css
└── script.js
```

### 2. Open the Landing Page

Simply open `index.html` in a modern web browser:

- **Chrome/Edge**: Right-click → Open with → Browser
- **Using Live Server** (recommended): Install the Live Server extension in VS Code and click "Go Live"

### 3. Test the Experience

1. The video should autoplay and play through once
2. After the video ends, it will hold on the last frame as a static background
3. Scroll down or click the scroll indicator to reveal the authentication forms
4. Test switching between Sign Up and Login forms
5. Try the form validation by submitting with invalid data

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Video Requirements

- **Format**: MP4 (H.264 codec recommended for best compatibility)
- **Aspect Ratio**: 16:9 or wider for best coverage
- **File Size**: Keep under 10MB for optimal loading
- **Duration**: 5-15 seconds recommended for landing page

## Fallback Behavior

If the video doesn't load:
- The hero section will show a solid color background
- All functionality remains intact
- Consider adding a fallback background image in `styles.css` if needed

## Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --beige-light: #E8DCC4;
    --beige-medium: #C9B8A0;
    --beige-dark: #8B7355;
    --brown-dark: #3D2E1F;
}
```

### Typography

Change the Google Font in `index.html` and update the `--font-family` variable in `styles.css`.

### Video Behavior

Modify the video control logic in `script.js`:

```javascript
// Current: plays once and holds last frame
video.addEventListener('ended', () => {
    video.pause();
});

// Alternative: loop video continuously
video.loop = true;
```

## Project Structure

```
Katha/
├── assets/
│   ├── videos/        # Video files
│   ├── images/        # Images and fallback backgrounds
│   └── icons/         # SVG icons (optional)
├── index.html         # Main landing page
├── styles.css         # Complete styling
├── script.js          # Interactive functionality
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with animations and responsive design
- **Vanilla JavaScript**: No dependencies, pure ES6+
- **Google Fonts**: Outfit font family

## Next Steps

- [ ] Add backend authentication API
- [ ] Implement password strength indicator
- [ ] Add social login options (Google, Facebook)
- [ ] Create email verification flow
- [ ] Add loading states and animations

## License

This project is part of the Katha platform.

---

**Made with ❤️ for storytellers**
