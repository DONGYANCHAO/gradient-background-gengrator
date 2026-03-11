/**
 * 色彩工具函数 - 用于色轮操作和色彩推荐算法
 */

export interface HSL {
  h: number; // 色相: 0-360
  s: number; // 饱和度: 0-100
  l: number; // 亮度: 0-100
}

export interface ColorHarmony {
  name: string;
  description: string;
  colors: string[];
}

/**
 * 将十六进制颜色转换为HSL
 */
export function hexToHSL(hex: string): HSL {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * 将HSL转换为十六进制颜色
 */
export function hslToHex(hsl: HSL): string {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;

  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (c: number) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * 标准化色相到0-360范围
 */
function normalizeHue(hue: number): number {
  return ((hue % 360) + 360) % 360;
}

/**
 * 生成互补色配色方案
 * 色轮上相对的颜色 (180度)
 */
export function getComplementaryColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);
  const complementaryHue = normalizeHue(hsl.h + 180);

  return {
    name: 'complementary',
    description: '互补色 - 高对比度，视觉冲击力强',
    colors: [
      baseColor,
      hslToHex({ h: complementaryHue, s: hsl.s, l: hsl.l }),
    ],
  };
}

/**
 * 生成类似色配色方案
 * 色轮上相邻的颜色 (±30度)
 */
export function getAnalogousColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);

  return {
    name: 'analogous',
    description: '类似色 - 和谐统一，视觉舒适',
    colors: [
      hslToHex({ h: normalizeHue(hsl.h - 30), s: hsl.s, l: hsl.l }),
      baseColor,
      hslToHex({ h: normalizeHue(hsl.h + 30), s: hsl.s, l: hsl.l }),
    ],
  };
}

/**
 * 生成三元色配色方案
 * 色轮上等距的三种颜色 (120度)
 */
export function getTriadicColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);

  return {
    name: 'triadic',
    description: '三元色 - 平衡且充满活力',
    colors: [
      baseColor,
      hslToHex({ h: normalizeHue(hsl.h + 120), s: hsl.s, l: hsl.l }),
      hslToHex({ h: normalizeHue(hsl.h + 240), s: hsl.s, l: hsl.l }),
    ],
  };
}

/**
 * 生成分裂互补色配色方案
 * 互补色两侧的颜色
 */
export function getSplitComplementaryColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);
  const complementaryHue = hsl.h + 180;

  return {
    name: 'split-complementary',
    description: '分裂互补色 - 对比强烈但更加柔和',
    colors: [
      baseColor,
      hslToHex({ h: normalizeHue(complementaryHue - 30), s: hsl.s, l: hsl.l }),
      hslToHex({ h: normalizeHue(complementaryHue + 30), s: hsl.s, l: hsl.l }),
    ],
  };
}

/**
 * 生成单色配色方案
 * 同一色相的不同明度
 */
export function getMonochromaticColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);

  return {
    name: 'monochromatic',
    description: '单色 - 简洁优雅，层次分明',
    colors: [
      hslToHex({ h: hsl.h, s: hsl.s, l: Math.max(20, hsl.l - 30) }),
      baseColor,
      hslToHex({ h: hsl.h, s: hsl.s, l: Math.min(80, hsl.l + 30) }),
    ],
  };
}

/**
 * 生成四元色配色方案
 * 色轮上两组互补色 (矩形配色)
 */
export function getTetradicColors(baseColor: string): ColorHarmony {
  const hsl = hexToHSL(baseColor);

  return {
    name: 'tetradic',
    description: '四元色 - 丰富多彩，需要平衡使用',
    colors: [
      baseColor,
      hslToHex({ h: normalizeHue(hsl.h + 90), s: hsl.s, l: hsl.l }),
      hslToHex({ h: normalizeHue(hsl.h + 180), s: hsl.s, l: hsl.l }),
      hslToHex({ h: normalizeHue(hsl.h + 270), s: hsl.s, l: hsl.l }),
    ],
  };
}

/**
 * 获取所有配色方案
 */
export function getAllColorHarmonies(baseColor: string): ColorHarmony[] {
  return [
    getComplementaryColors(baseColor),
    getAnalogousColors(baseColor),
    getTriadicColors(baseColor),
    getSplitComplementaryColors(baseColor),
    getMonochromaticColors(baseColor),
    getTetradicColors(baseColor),
  ];
}

/**
 * 根据色轮位置计算颜色
 * x, y 为色轮上的坐标 (-1 到 1)
 */
export function getColorFromWheelPosition(
  x: number,
  y: number,
  saturation: number = 100,
  lightness: number = 50
): string {
  // 计算角度 (色相)
  const angle = Math.atan2(y, x);
  const hue = normalizeHue((angle * 180) / Math.PI);

  // 计算距离 (用于调整饱和度)
  const distance = Math.min(1, Math.sqrt(x * x + y * y));
  const adjustedSaturation = Math.round(saturation * distance);

  return hslToHex({
    h: hue,
    s: adjustedSaturation,
    l: lightness,
  });
}

/**
 * 获取色轮上某角度的颜色
 */
export function getColorAtAngle(
  angle: number,
  saturation: number = 100,
  lightness: number = 50
): string {
  return hslToHex({
    h: normalizeHue(angle),
    s: saturation,
    l: lightness,
  });
}

/**
 * 计算两个颜色之间的角度差
 */
export function getColorAngleDifference(color1: string, color2: string): number {
  const hsl1 = hexToHSL(color1);
  const hsl2 = hexToHSL(color2);

  let diff = Math.abs(hsl1.h - hsl2.h);
  if (diff > 180) {
    diff = 360 - diff;
  }
  return diff;
}

/**
 * 判断配色方案的和谐度评分 (0-100)
 */
export function calculateHarmonyScore(colors: string[]): number {
  if (colors.length < 2) return 0;

  let totalScore = 0;
  const angles: number[] = [];

  // 计算所有颜色之间的角度
  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      angles.push(getColorAngleDifference(colors[i], colors[j]));
    }
  }

  // 基于经典配色角度评分
  const idealAngles = [0, 30, 60, 90, 120, 150, 180];
  angles.forEach((angle) => {
    const closestIdeal = idealAngles.reduce((prev, curr) =>
      Math.abs(curr - angle) < Math.abs(prev - angle) ? curr : prev
    );
    const deviation = Math.abs(angle - closestIdeal);
    totalScore += Math.max(0, 100 - deviation * 2);
  });

  return Math.round(totalScore / angles.length);
}

/**
 * 为渐变生成推荐的双色组合
 */
export function getRecommendedGradientPair(baseColor: string): { color1: string; color2: string; harmony: string } {
  const hsl = hexToHSL(baseColor);

  // 根据基础色的色相选择最佳配色方案
  const hue = hsl.h;

  // 暖色调 (红、橙、黄)
  if (hue >= 0 && hue < 60) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue + 30), s: hsl.s, l: Math.min(70, hsl.l + 10) }),
      harmony: 'analogous',
    };
  }

  // 黄绿色调
  if (hue >= 60 && hue < 90) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue + 120), s: hsl.s, l: hsl.l }),
      harmony: 'triadic',
    };
  }

  // 绿色调
  if (hue >= 90 && hue < 150) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue + 150), s: Math.min(100, hsl.s + 20), l: hsl.l }),
      harmony: 'split-complementary',
    };
  }

  // 青色调
  if (hue >= 150 && hue < 210) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue + 180), s: hsl.s, l: Math.min(70, hsl.l + 15) }),
      harmony: 'complementary',
    };
  }

  // 蓝色调
  if (hue >= 210 && hue < 270) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue - 30), s: hsl.s, l: hsl.l }),
      harmony: 'analogous',
    };
  }

  // 紫色调
  if (hue >= 270 && hue < 300) {
    return {
      color1: baseColor,
      color2: hslToHex({ h: normalizeHue(hue + 120), s: hsl.s, l: hsl.l }),
      harmony: 'triadic',
    };
  }

  // 洋红/粉色调
  return {
    color1: baseColor,
    color2: hslToHex({ h: normalizeHue(hue + 180), s: hsl.s, l: hsl.l }),
    harmony: 'complementary',
  };
}
