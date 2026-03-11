# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview and customizable color palettes.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Color Wheel Selector**: Interactive color wheel for selecting colors with intuitive drag-and-drop
- **Dual Selection Modes**:
  - **Free Mode**: Select any two colors freely on the color wheel
  - **Recommended Mode**: Choose from professional color harmony algorithms
- **Color Harmony Algorithms**:
  - 互补色 (Complementary)
  - 邻近色 (Analogous)
  - 三元色 (Triadic)
  - 分裂互补 (Split-Complementary)
  - 四元色 (Tetradic)
- **Custom Color Palettes**: Add up to 8 colors to create unique gradients
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Harmony Algorithm

The application uses traditional color theory based on the 12-color wheel. When you select a primary color in Recommended Mode, the system automatically generates harmonious color combinations using the following algorithms:

- **Complementary (180°)**: Colors directly opposite each other on the wheel, creating high contrast
- **Analogous (±30°)**: Colors adjacent to each other, creating harmonious, cohesive palettes
- **Triadic (±120°)**: Three colors evenly spaced around the wheel, vibrant and balanced
- **Split-Complementary (±150°)**: Variation of complementary using adjacent colors, less intense
- **Tetradic (±90°)**: Four colors forming a rectangle, rich and versatile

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

## Project Structure

Key files and directories:

```
src/
├── app/
│   ├── page.tsx          # Main application page
│   └── api/route.ts      # API endpoint for gradient generation
├── components/
│   ├── ColorWheel.tsx    # New color wheel component
│   └── ui/               # UI components
├── hooks/
│   └── useGradientGenerator.tsx  # State management
└── lib/
    ├── utils.ts          # Extended color utility functions
    └── constants.ts      # Color presets
```

## Color Utility Functions

The application includes comprehensive color manipulation utilities in `src/lib/utils.ts`:

- `hexToRgb()` / `rgbToHex()`: RGB and hex color conversion
- `rgbToHsb()` / `hsbToRgb()`: RGB and HSB color space conversion
- `generateColorHarmonies()`: Generates 5 different color harmony combinations
- `getRecommendedColors()`: Returns the recommended complementary color pair

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
