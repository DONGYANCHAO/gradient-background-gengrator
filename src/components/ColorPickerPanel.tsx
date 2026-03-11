'use client';

import React, { useState, useCallback } from 'react';
import { ColorWheel } from './ColorWheel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  getAllColorHarmonies,
  getRecommendedGradientPair,
  ColorHarmony,
} from '@/lib/colorUtils';
import {
  Palette,
  Wand2,
  Shuffle,
  Check,
  Info,
  RefreshCcw,
} from 'lucide-react';

interface ColorPickerPanelProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
  className?: string;
}

type SelectionMode = 'free' | 'recommend';

export function ColorPickerPanel({
  colors,
  onColorsChange,
  className,
}: ColorPickerPanelProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [color1, setColor1] = useState(colors[0] || '#5135FF');
  const [color2, setColor2] = useState(colors[1] || '#FF5828');
  const [recommendations, setRecommendations] = useState<ColorHarmony[]>([]);
  const [selectedHarmony, setSelectedHarmony] = useState<string | null>(null);

  // 当颜色改变时更新父组件
  const updateColors = useCallback(
    (c1: string, c2: string) => {
      setColor1(c1);
      setColor2(c2);
      onColorsChange([c1, c2]);
    },
    [onColorsChange]
  );

  // 处理颜色1变化
  const handleColor1Change = useCallback(
    (newColor: string) => {
      setColor1(newColor);
      if (mode === 'recommend') {
        const recommendation = getRecommendedGradientPair(newColor);
        setColor2(recommendation.color2);
        onColorsChange([newColor, recommendation.color2]);
        setSelectedHarmony(recommendation.harmony);
      } else {
        onColorsChange([newColor, color2]);
      }
    },
    [mode, color2, onColorsChange]
  );

  // 处理颜色2变化
  const handleColor2Change = useCallback(
    (newColor: string) => {
      setColor2(newColor);
      onColorsChange([color1, newColor]);
    },
    [color1, onColorsChange]
  );

  // 生成推荐配色
  const generateRecommendations = useCallback(() => {
    const harmonies = getAllColorHarmonies(color1);
    setRecommendations(harmonies);
  }, [color1]);

  // 切换模式
  const handleModeChange = useCallback(
    (newMode: SelectionMode) => {
      setMode(newMode);
      if (newMode === 'recommend') {
        const recommendation = getRecommendedGradientPair(color1);
        updateColors(recommendation.color1, recommendation.color2);
        setSelectedHarmony(recommendation.harmony);
        generateRecommendations();
      }
    },
    [color1, updateColors, generateRecommendations]
  );

  // 应用推荐配色
  const applyHarmony = useCallback(
    (harmony: ColorHarmony) => {
      if (harmony.colors.length >= 2) {
        updateColors(harmony.colors[0], harmony.colors[1]);
        setSelectedHarmony(harmony.name);
      }
    },
    [updateColors]
  );

  // 随机颜色
  const randomizeColors = useCallback(() => {
    const randomColor = () =>
      '#' +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0')
        .toUpperCase();
    const c1 = randomColor();
    if (mode === 'recommend') {
      const recommendation = getRecommendedGradientPair(c1);
      updateColors(recommendation.color1, recommendation.color2);
      setSelectedHarmony(recommendation.harmony);
    } else {
      const c2 = randomColor();
      updateColors(c1, c2);
    }
  }, [mode, updateColors]);

  // 交换颜色
  const swapColors = useCallback(() => {
    updateColors(color2, color1);
  }, [color1, color2, updateColors]);

  return (
    <div className={cn('space-y-6', className)}>
      {/* 模式选择 */}
      <div className="flex items-center gap-2 p-1 bg-muted rounded-lg">
        <button
          onClick={() => handleModeChange('free')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
            mode === 'free'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Palette className="w-4 h-4" />
          自由选择
        </button>
        <button
          onClick={() => handleModeChange('recommend')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
            mode === 'recommend'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Wand2 className="w-4 h-4" />
          推荐选择
        </button>
      </div>

      {/* 色轮 */}
      <div className="flex flex-col items-center gap-4">
        <ColorWheel
          color1={color1}
          color2={color2}
          onColor1Change={handleColor1Change}
          onColor2Change={handleColor2Change}
          mode={mode}
          className="mx-auto"
        />

        {/* 颜色输入 */}
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 flex items-center gap-2">
            <div className="relative">
              <Input
                type="color"
                value={color1}
                onChange={(e) => handleColor1Change(e.target.value)}
                className="w-12 h-12 p-1 rounded-xl cursor-pointer border-2"
              />
            </div>
            <Input
              type="text"
              value={color1.toUpperCase()}
              onChange={(e) => handleColor1Change(e.target.value)}
              className="font-mono text-sm tracking-wider uppercase flex-1"
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={swapColors}
            className="text-muted-foreground hover:text-foreground"
          >
            <RefreshCcw className="w-4 h-4" />
          </Button>

          <div className="flex-1 flex items-center gap-2">
            <div className="relative">
              <Input
                type="color"
                value={color2}
                onChange={(e) => handleColor2Change(e.target.value)}
                className="w-12 h-12 p-1 rounded-xl cursor-pointer border-2"
              />
            </div>
            <Input
              type="text"
              value={color2.toUpperCase()}
              onChange={(e) => handleColor2Change(e.target.value)}
              className="font-mono text-sm tracking-wider uppercase flex-1"
            />
          </div>
        </div>

        {/* 随机按钮 */}
        <Button
          variant="outline"
          onClick={randomizeColors}
          className="w-full"
        >
          <Shuffle className="w-4 h-4 mr-2" />
          随机颜色
        </Button>
      </div>

      {/* 推荐配色方案 */}
      {mode === 'recommend' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Info className="w-4 h-4" />
            <span>基于色彩理论推荐的配色方案</span>
          </div>

          <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
            {recommendations.map((harmony) => (
              <button
                key={harmony.name}
                onClick={() => applyHarmony(harmony)}
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left',
                  selectedHarmony === harmony.name
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                )}
              >
                {/* 颜色预览 */}
                <div className="flex -space-x-1">
                  {harmony.colors.slice(0, 4).map((color, idx) => (
                    <div
                      key={idx}
                      className="w-6 h-6 rounded-full border-2 border-background"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm capitalize">
                    {harmony.name === 'complementary' && '互补色'}
                    {harmony.name === 'analogous' && '类似色'}
                    {harmony.name === 'triadic' && '三元色'}
                    {harmony.name === 'split-complementary' && '分裂互补色'}
                    {harmony.name === 'monochromatic' && '单色'}
                    {harmony.name === 'tetradic' && '四元色'}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {harmony.description}
                  </div>
                </div>

                {selectedHarmony === harmony.name && (
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 模式说明 */}
      <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
        {mode === 'free' ? (
          <p>
            自由选择模式：在色轮上拖动两个颜色点，自由组合您喜欢的渐变色。
          </p>
        ) : (
          <p>
            推荐选择模式：选择主色后，系统会根据色彩理论自动推荐最佳配色方案。
          </p>
        )}
      </div>
    </div>
  );
}
