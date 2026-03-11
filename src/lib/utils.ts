import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function colorToParam(color: string): string {
  if (color.startsWith('#')) {
    return 'hex_' + color.slice(1);
  }
  return color;
}

export function paramToColor(param: string): string {
  if (param.startsWith('hex_')) {
    return '#' + param.slice(4);
  }
  return param;
}

export interface HSB {
  h: number;
  s: number;
  b: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): RGB {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => {
    const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

export function rgbToHsb(r: number, g: number, b: number): HSB {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const s = max === 0 ? 0 : (max - min) / max;
  const v = max;

  if (max !== min) {
    const d = max - min;
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, b: v * 100 };
}

export function hsbToRgb(h: number, s: number, b: number): RGB {
  h /= 360;
  s /= 100;
  b /= 100;
  let r = 0, g = 0, bb = 0;
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = b * (1 - s);
  const q = b * (1 - f * s);
  const t = b * (1 - (1 - f) * s);

  switch (i % 6) {
    case 0: r = b; g = t; bb = p; break;
    case 1: r = q; g = b; bb = p; break;
    case 2: r = p; g = b; bb = t; break;
    case 3: r = p; g = q; bb = b; break;
    case 4: r = t; g = p; bb = b; break;
    case 5: r = b; g = p; bb = q; break;
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(bb * 255)
  };
}

export function hexToHsb(hex: string): HSB {
  const rgb = hexToRgb(hex);
  return rgbToHsb(rgb.r, rgb.g, rgb.b);
}

export function hsbToHex(h: number, s: number, b: number): string {
  const rgb = hsbToRgb(h, s, b);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

export type HarmonyType = 'complementary' | 'analogous' | 'triadic' | 'split-complementary' | 'tetradic';

export interface HarmonyColors {
  primary: string;
  secondary: string;
  type: HarmonyType;
  name: string;
}

export function generateColorHarmonies(primaryColor: string): HarmonyColors[] {
  const hsb = hexToHsb(primaryColor);
  const harmonies: HarmonyColors[] = [];

  const complementaryHue = (hsb.h + 180) % 360;
  harmonies.push({
    primary: primaryColor,
    secondary: hsbToHex(complementaryHue, hsb.s, hsb.b),
    type: 'complementary',
    name: '互补色'
  });

  const analogousHue1 = (hsb.h + 30) % 360;
  harmonies.push({
    primary: primaryColor,
    secondary: hsbToHex(analogousHue1, hsb.s, hsb.b),
    type: 'analogous',
    name: '邻近色'
  });

  const triadicHue1 = (hsb.h + 120) % 360;
  harmonies.push({
    primary: primaryColor,
    secondary: hsbToHex(triadicHue1, hsb.s, hsb.b),
    type: 'triadic',
    name: '三元色'
  });

  const splitCompHue1 = (hsb.h + 150) % 360;
  harmonies.push({
    primary: primaryColor,
    secondary: hsbToHex(splitCompHue1, hsb.s, hsb.b),
    type: 'split-complementary',
    name: '分裂互补'
  });

  const tetradicHue1 = (hsb.h + 90) % 360;
  harmonies.push({
    primary: primaryColor,
    secondary: hsbToHex(tetradicHue1, hsb.s, hsb.b),
    type: 'tetradic',
    name: '四元色'
  });

  return harmonies;
}

export function getRecommendedColors(primaryColor: string): HarmonyColors {
  const harmonies = generateColorHarmonies(primaryColor);
  return harmonies[0];
}