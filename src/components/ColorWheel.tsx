'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn, hexToHsb, hsbToHex, generateColorHarmonies, HarmonyColors } from '@/lib/utils';
import { Palette, Sparkles, MousePointer2, Check } from 'lucide-react';

type SelectionMode = 'free' | 'recommended';

interface ColorWheelProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
}

export function ColorWheel({ colors, onColorsChange }: ColorWheelProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [selectedHarmony, setSelectedHarmony] = useState<HarmonyColors | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDragging = useRef<number | null>(null);

  const wheelSize = 280;
  const centerX = wheelSize / 2;
  const centerY = wheelSize / 2;
  const radius = wheelSize / 2 - 20;

  const primaryColor = colors[0] || '#FF0000';
  const secondaryColor = colors[1] || '#00FFFF';

  useEffect(() => {
    drawColorWheel();
  }, [primaryColor, secondaryColor]);

  const drawColorWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, wheelSize, wheelSize);

    for (let angle = 0; angle < 360; angle++) {
      const startAngle = (angle - 0.5) * Math.PI / 180;
      const endAngle = (angle + 0.5) * Math.PI / 180;
      
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      gradient.addColorStop(0, hsbToHex(angle, 0, 100));
      gradient.addColorStop(1, hsbToHex(angle, 100, 100));

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    drawColorMarker(ctx, primaryColor, 0, 'primary');
    drawColorMarker(ctx, secondaryColor, 1, 'secondary');
  };

  const drawColorMarker = (ctx: CanvasRenderingContext2D, color: string, index: number, type: 'primary' | 'secondary') => {
    const hsb = hexToHsb(color);
    const angle = hsb.h * Math.PI / 180;
    const distance = (hsb.s / 100) * radius;
    
    const x = centerX + distance * Math.cos(angle - Math.PI / 2);
    const y = centerY + distance * Math.sin(angle - Math.PI / 2);

    ctx.beginPath();
    ctx.arc(x, y, 16, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2 * Math.PI);
    ctx.fillStyle = index === 0 ? '#fff' : '#000';
    ctx.fill();
  };

  const getColorFromPosition = (x: number, y: number): string => {
    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > radius) {
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      return hsbToHex((angle * 180 / Math.PI + 360) % 360, 100, 100);
    }
    
    const angle = Math.atan2(dy, dx) + Math.PI / 2;
    const hue = (angle * 180 / Math.PI + 360) % 360;
    const saturation = Math.min(100, (distance / radius) * 100);
    
    return hsbToHex(hue, saturation, 100);
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const primaryHsb = hexToHsb(primaryColor);
    const primaryAngle = primaryHsb.h * Math.PI / 180;
    const primaryDistance = (primaryHsb.s / 100) * radius;
    const primaryX = centerX + primaryDistance * Math.cos(primaryAngle - Math.PI / 2);
    const primaryY = centerY + primaryDistance * Math.sin(primaryAngle - Math.PI / 2);
    
    const secondaryHsb = hexToHsb(secondaryColor);
    const secondaryAngle = secondaryHsb.h * Math.PI / 180;
    const secondaryDistance = (secondaryHsb.s / 100) * radius;
    const secondaryX = centerX + secondaryDistance * Math.cos(secondaryAngle - Math.PI / 2);
    const secondaryY = centerY + secondaryDistance * Math.sin(secondaryAngle - Math.PI / 2);
    
    const distToPrimary = Math.sqrt((x - primaryX) ** 2 + (y - primaryY) ** 2);
    const distToSecondary = Math.sqrt((x - secondaryX) ** 2 + (y - secondaryY) ** 2);
    
    if (distToPrimary < 20) {
      isDragging.current = 0;
    } else if (distToSecondary < 20) {
      isDragging.current = 1;
    } else {
      isDragging.current = colors.length === 1 ? 0 : 1;
      updateColorFromPosition(x, y);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging.current === null) return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    updateColorFromPosition(x, y);
  };

  const handleCanvasMouseUp = () => {
    isDragging.current = null;
  };

  const updateColorFromPosition = (x: number, y: number) => {
    const newColor = getColorFromPosition(x, y);
    
    if (mode === 'free') {
      const newColors = [...colors];
      if (isDragging.current !== null) {
        newColors[isDragging.current] = newColor;
      } else {
        if (newColors.length === 0) {
          newColors.push(newColor);
        } else if (newColors.length === 1) {
          newColors.push(newColor);
        } else {
          newColors[0] = newColor;
        }
      }
      onColorsChange(newColors);
    } else {
      const harmonies = generateColorHarmonies(newColor);
      setSelectedHarmony(harmonies[0]);
      onColorsChange([harmonies[0].primary, harmonies[0].secondary]);
    }
  };

  const harmonies = generateColorHarmonies(primaryColor);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold text-lg">色轮选择器</h3>
        </div>
        <div className="flex bg-muted rounded-lg p-1">
          <Button
            variant={mode === 'free' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMode('free')}
            className="flex-1"
          >
            <MousePointer2 className="w-4 h-4 mr-2" />
            自由选择
          </Button>
          <Button
            variant={mode === 'recommended' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => {
              setMode('recommended');
              const harmonies = generateColorHarmonies(primaryColor);
              setSelectedHarmony(harmonies[0]);
              onColorsChange([harmonies[0].primary, harmonies[0].secondary]);
            }}
            className="flex-1"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            推荐选择
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={wheelSize}
            height={wheelSize}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onMouseLeave={handleCanvasMouseUp}
            className="rounded-full cursor-crosshair shadow-lg border-4 border-white"
          />
          <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-4">
            <div className="text-center">
              <div
                className="w-10 h-10 rounded-full border-2 border-white shadow-md mx-auto"
                style={{ backgroundColor: primaryColor }}
              />
              <span className="text-xs font-mono text-muted-foreground mt-1">主色</span>
            </div>
            <div className="text-center">
              <div
                className="w-10 h-10 rounded-full border-2 border-white shadow-md mx-auto"
                style={{ backgroundColor: secondaryColor }}
              />
              <span className="text-xs font-mono text-muted-foreground mt-1">辅色</span>
            </div>
          </div>
        </div>
      </div>

      {mode === 'recommended' && (
        <div className="space-y-4 pt-8">
          <h4 className="font-medium text-sm text-muted-foreground">选择配色方案：</h4>
          <div className="grid grid-cols-5 gap-2">
            {harmonies.map((harmony, index) => (
              <button
                key={harmony.type}
                onClick={() => {
                  setSelectedHarmony(harmony);
                  onColorsChange([harmony.primary, harmony.secondary]);
                }}
                className={cn(
                  "relative rounded-lg overflow-hidden aspect-square border-2 transition-all hover:scale-105",
                  selectedHarmony?.type === harmony.type ? "border-primary ring-2 ring-primary/30" : "border-border"
                )}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(135deg, ${harmony.primary} 50%, ${harmony.secondary} 50%)` }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-xs text-white font-medium truncate">{harmony.name}</span>
                </div>
                {selectedHarmony?.type === harmony.type && (
                  <div className="absolute top-1 right-1">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
