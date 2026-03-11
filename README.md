# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview, interactive color wheel, and AI-powered color recommendations.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Visual color selection with dual-color picker on a circular color wheel
- **Dual Selection Modes**:
  - **Free Selection**: Manually choose any two colors on the color wheel
  - **Recommendation Mode**: AI-powered color suggestions based on color theory
- **Color Harmony Algorithms**: Supports 6 classical color harmony rules:
  - Complementary (互补色) - High contrast, visually striking
  - Analogous (类似色) - Harmonious and comfortable
  - Triadic (三元色) - Balanced and vibrant
  - Split-Complementary (分裂互补色) - Strong contrast but softer
  - Monochromatic (单色) - Elegant and layered
  - Tetradic (四元色) - Rich and colorful
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Selection System

### Free Selection Mode
In free selection mode, you can:
- Drag two color points on the color wheel
- Manually input hex color values
- Swap colors with one click
- Generate random color combinations

### Recommendation Mode
In recommendation mode, the system:
- Analyzes your selected base color
- Automatically recommends the best matching color based on color theory
- Provides 6 different harmony scheme options
- Adapts recommendations based on the color's hue (warm/cool tones)

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or similar package manager command
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or similar package manager command
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or similar package manager command
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

## Testing

Run the test suite to verify color utility functions:

```bash
# Run Jest tests (if Jest is configured)
npm test

# Or run manual tests in browser console
# Open browser DevTools and run:
runColorTests()
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── route.ts          # API endpoint for SVG generation
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Main page with color picker
├── components/
│   ├── ui/                   # UI components (Button, Input, Card)
│   ├── ColorWheel.tsx        # Interactive color wheel component
│   └── ColorPickerPanel.tsx  # Color selection panel with modes
├── hooks/
│   └── useGradientGenerator.tsx
├── lib/
│   ├── services/
│   │   └── gradientGenerator.ts
│   ├── colorUtils.ts         # Color theory algorithms
│   ├── constants.ts
│   └── utils.ts
└── __tests__/
    └── colorUtils.test.ts    # Test suite for color utilities
```

## Color Theory Implementation

The application implements classical color theory algorithms:

### Color Space Conversion
- HEX ↔ HSL bidirectional conversion
- Hue normalization (0-360°)
- Saturation and lightness adjustments

### Harmony Calculation
All harmony calculations are based on the HSL color wheel:
- **Complementary**: Hue + 180°
- **Analogous**: Hue ± 30°
- **Triadic**: Hue + 120°, Hue + 240°
- **Split-Complementary**: Hue + 180° ± 30°
- **Monochromatic**: Same hue, varying lightness
- **Tetradic**: Hue + 90°, +180°, +270°

### Smart Recommendation
The recommendation engine selects optimal harmony based on hue:
- Warm tones (0-60°): Analogous
- Yellow-green (60-90°): Triadic
- Green (90-150°): Split-complementary
- Cyan (150-210°): Complementary
- Blue (210-270°): Analogous
- Purple (270-300°): Triadic
- Magenta (300-360°): Complementary

## Browser Compatibility

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Color Theory - Adobe](https://color.adobe.com/create/color-wheel) - understand color harmonies
- [HSL Color Space](https://en.wikipedia.org/wiki/HSL_and_HSV) - learn about HSL color model

## License

MIT License - feel free to use this project for personal or commercial purposes.
