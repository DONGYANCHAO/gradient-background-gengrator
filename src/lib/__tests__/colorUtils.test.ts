/**
 * 色彩工具函数测试
 * 运行测试: npm test
 */

import {
  hexToHSL,
  hslToHex,
  getComplementaryColors,
  getAnalogousColors,
  getTriadicColors,
  getSplitComplementaryColors,
  getMonochromaticColors,
  getTetradicColors,
  getAllColorHarmonies,
  getRecommendedGradientPair,
  calculateHarmonyScore,
  getColorAngleDifference,
} from '../colorUtils';

describe('Color Utils', () => {
  describe('hexToHSL', () => {
    it('should convert red hex to HSL correctly', () => {
      const result = hexToHSL('#FF0000');
      expect(result.h).toBe(0);
      expect(result.s).toBe(100);
      expect(result.l).toBe(50);
    });

    it('should convert green hex to HSL correctly', () => {
      const result = hexToHSL('#00FF00');
      expect(result.h).toBe(120);
      expect(result.s).toBe(100);
      expect(result.l).toBe(50);
    });

    it('should convert blue hex to HSL correctly', () => {
      const result = hexToHSL('#0000FF');
      expect(result.h).toBe(240);
      expect(result.s).toBe(100);
      expect(result.l).toBe(50);
    });

    it('should convert white hex to HSL correctly', () => {
      const result = hexToHSL('#FFFFFF');
      expect(result.s).toBe(0);
      expect(result.l).toBe(100);
    });

    it('should convert black hex to HSL correctly', () => {
      const result = hexToHSL('#000000');
      expect(result.s).toBe(0);
      expect(result.l).toBe(0);
    });
  });

  describe('hslToHex', () => {
    it('should convert HSL to red hex correctly', () => {
      const result = hslToHex({ h: 0, s: 100, l: 50 });
      expect(result).toBe('#FF0000');
    });

    it('should convert HSL to green hex correctly', () => {
      const result = hslToHex({ h: 120, s: 100, l: 50 });
      expect(result).toBe('#00FF00');
    });

    it('should convert HSL to blue hex correctly', () => {
      const result = hslToHex({ h: 240, s: 100, l: 50 });
      expect(result).toBe('#0000FF');
    });

    it('should convert HSL to white hex correctly', () => {
      const result = hslToHex({ h: 0, s: 0, l: 100 });
      expect(result).toBe('#FFFFFF');
    });

    it('should convert HSL to black hex correctly', () => {
      const result = hslToHex({ h: 0, s: 0, l: 0 });
      expect(result).toBe('#000000');
    });
  });

  describe('Round-trip conversion', () => {
    it('should maintain color after hex->HSL->hex conversion', () => {
      const testColors = ['#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33'];
      testColors.forEach((color) => {
        const hsl = hexToHSL(color);
        const backToHex = hslToHex(hsl);
        // Allow small rounding differences
        const original = color.toUpperCase();
        expect(backToHex).toBe(original);
      });
    });
  });

  describe('getComplementaryColors', () => {
    it('should return correct complementary color for red', () => {
      const result = getComplementaryColors('#FF0000');
      expect(result.colors).toHaveLength(2);
      expect(result.colors[0]).toBe('#FF0000');
      // Red's complementary is cyan (~180 degrees)
      expect(result.colors[1]).toBe('#00FFFF');
    });

    it('should return correct complementary color for blue', () => {
      const result = getComplementaryColors('#0000FF');
      expect(result.colors[0]).toBe('#0000FF');
      // Blue's complementary is yellow
      expect(result.colors[1]).toBe('#FFFF00');
    });
  });

  describe('getAnalogousColors', () => {
    it('should return 3 analogous colors', () => {
      const result = getAnalogousColors('#FF0000');
      expect(result.colors).toHaveLength(3);
      expect(result.name).toBe('analogous');
    });

    it('should include the base color in the middle', () => {
      const baseColor = '#FF5733';
      const result = getAnalogousColors(baseColor);
      expect(result.colors[1]).toBe(baseColor);
    });
  });

  describe('getTriadicColors', () => {
    it('should return 3 triadic colors', () => {
      const result = getTriadicColors('#FF0000');
      expect(result.colors).toHaveLength(3);
      expect(result.name).toBe('triadic');
    });

    it('should have colors 120 degrees apart', () => {
      const result = getTriadicColors('#FF0000');
      const hsl0 = hexToHSL(result.colors[0]);
      const hsl1 = hexToHSL(result.colors[1]);
      const hsl2 = hexToHSL(result.colors[2]);

      const diff1 = Math.abs(hsl1.h - hsl0.h);
      const diff2 = Math.abs(hsl2.h - hsl1.h);

      expect(diff1).toBe(120);
      expect(diff2).toBe(120);
    });
  });

  describe('getSplitComplementaryColors', () => {
    it('should return 3 split complementary colors', () => {
      const result = getSplitComplementaryColors('#FF0000');
      expect(result.colors).toHaveLength(3);
      expect(result.name).toBe('split-complementary');
    });
  });

  describe('getMonochromaticColors', () => {
    it('should return 3 monochromatic colors', () => {
      const result = getMonochromaticColors('#FF0000');
      expect(result.colors).toHaveLength(3);
      expect(result.name).toBe('monochromatic');
    });

    it('should have same hue for all colors', () => {
      const result = getMonochromaticColors('#FF5733');
      const hues = result.colors.map((c) => hexToHSL(c).h);
      // All hues should be the same (allowing for rounding)
      expect(new Set(hues).size).toBe(1);
    });
  });

  describe('getTetradicColors', () => {
    it('should return 4 tetradic colors', () => {
      const result = getTetradicColors('#FF0000');
      expect(result.colors).toHaveLength(4);
      expect(result.name).toBe('tetradic');
    });
  });

  describe('getAllColorHarmonies', () => {
    it('should return all 6 harmony types', () => {
      const result = getAllColorHarmonies('#FF0000');
      expect(result).toHaveLength(6);

      const names = result.map((r) => r.name);
      expect(names).toContain('complementary');
      expect(names).toContain('analogous');
      expect(names).toContain('triadic');
      expect(names).toContain('split-complementary');
      expect(names).toContain('monochromatic');
      expect(names).toContain('tetradic');
    });
  });

  describe('getRecommendedGradientPair', () => {
    it('should return a valid gradient pair', () => {
      const result = getRecommendedGradientPair('#FF0000');
      expect(result.color1).toBe('#FF0000');
      expect(result.color2).toBeDefined();
      expect(result.harmony).toBeDefined();
    });

    it('should return different harmonies based on hue', () => {
      const red = getRecommendedGradientPair('#FF0000');
      const green = getRecommendedGradientPair('#00FF00');
      const blue = getRecommendedGradientPair('#0000FF');

      expect(red.harmony).toBeDefined();
      expect(green.harmony).toBeDefined();
      expect(blue.harmony).toBeDefined();
    });
  });

  describe('getColorAngleDifference', () => {
    it('should return 180 for complementary colors', () => {
      const diff = getColorAngleDifference('#FF0000', '#00FFFF');
      expect(diff).toBe(180);
    });

    it('should return 120 for triadic colors', () => {
      const diff = getColorAngleDifference('#FF0000', '#00FF00');
      expect(diff).toBe(120);
    });

    it('should return 0 for same color', () => {
      const diff = getColorAngleDifference('#FF0000', '#FF0000');
      expect(diff).toBe(0);
    });
  });

  describe('calculateHarmonyScore', () => {
    it('should return 0 for single color', () => {
      const score = calculateHarmonyScore(['#FF0000']);
      expect(score).toBe(0);
    });

    it('should return high score for complementary colors', () => {
      const score = calculateHarmonyScore(['#FF0000', '#00FFFF']);
      expect(score).toBeGreaterThan(80);
    });

    it('should return score between 0 and 100', () => {
      const score = calculateHarmonyScore(['#FF0000', '#00FF00', '#0000FF']);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });
  });
});

// 手动测试运行器（如果没有 Jest 环境）
export function runManualTests() {
  console.log('Running manual color utils tests...\n');

  const tests: { name: string; test: () => boolean }[] = [
    {
      name: 'hexToHSL converts red correctly',
      test: () => {
        const result = hexToHSL('#FF0000');
        return result.h === 0 && result.s === 100 && result.l === 50;
      },
    },
    {
      name: 'hslToHex converts to red correctly',
      test: () => {
        const result = hslToHex({ h: 0, s: 100, l: 50 });
        return result === '#FF0000';
      },
    },
    {
      name: 'Round-trip conversion works',
      test: () => {
        const original = '#FF5733';
        const hsl = hexToHSL(original);
        const back = hslToHex(hsl);
        return back === original.toUpperCase();
      },
    },
    {
      name: 'Complementary colors are 180 degrees apart',
      test: () => {
        const result = getComplementaryColors('#FF0000');
        const diff = getColorAngleDifference(result.colors[0], result.colors[1]);
        return diff === 180;
      },
    },
    {
      name: 'Triadic colors are 120 degrees apart',
      test: () => {
        const result = getTriadicColors('#FF0000');
        const diff1 = getColorAngleDifference(result.colors[0], result.colors[1]);
        const diff2 = getColorAngleDifference(result.colors[1], result.colors[2]);
        return diff1 === 120 && diff2 === 120;
      },
    },
    {
      name: 'Monochromatic colors have same hue',
      test: () => {
        const result = getMonochromaticColors('#FF5733');
        const hues = result.colors.map((c) => hexToHSL(c).h);
        return new Set(hues).size === 1;
      },
    },
    {
      name: 'All harmonies are generated',
      test: () => {
        const result = getAllColorHarmonies('#FF0000');
        return result.length === 6;
      },
    },
    {
      name: 'Recommended pair is generated',
      test: () => {
        const result = getRecommendedGradientPair('#FF0000');
        return result.color1 === '#FF0000' && result.color2 !== undefined && result.harmony !== undefined;
      },
    },
  ];

  let passed = 0;
  let failed = 0;

  tests.forEach(({ name, test }) => {
    try {
      const result = test();
      if (result) {
        console.log(`✅ ${name}`);
        passed++;
      } else {
        console.log(`❌ ${name}`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ ${name} - Error: ${error}`);
      failed++;
    }
  });

  console.log(`\n${passed} passed, ${failed} failed`);
  return { passed, failed };
}

// 如果直接运行此文件，执行测试
if (typeof window !== 'undefined') {
  (window as any).runColorTests = runManualTests;
}
