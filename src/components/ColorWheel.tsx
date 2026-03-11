'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { hexToHSL, hslToHex, getRecommendedGradientPair } from '@/lib/colorUtils';

interface ColorWheelProps {
  color1: string;
  color2: string;
  onColor1Change: (color: string) => void;
  onColor2Change: (color: string) => void;
  mode: 'free' | 'recommend';
  className?: string;
}

export function ColorWheel({
  color1,
  color2,
  onColor1Change,
  onColor2Change,
  mode,
  className,
}: ColorWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<'color1' | 'color2' | null>(null);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);

  // 绘制色轮
  const drawColorWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制色轮
    for (let angle = 0; angle < 360; angle++) {
      const startAngle = ((angle - 1) * Math.PI) / 180;
      const endAngle = (angle * Math.PI) / 180;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();

      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      gradient.addColorStop(0, '#FFFFFF');
      gradient.addColorStop(0.5, `hsl(${angle}, 100%, 50%)`);
      gradient.addColorStop(1, `hsl(${angle}, 100%, 50%)`);

      ctx.fillStyle = gradient;
      ctx.fill();
    }

    // 绘制外圈边框
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, []);

  // 获取色轮上的位置对应的颜色
  const getColorFromPosition = useCallback(
    (clientX: number, clientY: number): string | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) - 10;

      const dx = x - centerX;
      const dy = y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > radius) return null;

      let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (angle < 0) angle += 360;

      // 根据距离调整饱和度
      const saturation = Math.min(100, (distance / radius) * 100);

      return hslToHex({ h: Math.round(angle), s: Math.round(saturation), l: 50 });
    },
    []
  );

  // 获取颜色在色轮上的位置
  const getPositionFromColor = useCallback(
    (color: string): { x: number; y: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const hsl = hexToHSL(color);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) - 10;

      const angleRad = (hsl.h * Math.PI) / 180;
      const distance = (hsl.s / 100) * radius;

      return {
        x: centerX + Math.cos(angleRad) * distance,
        y: centerY + Math.sin(angleRad) * distance,
      };
    },
    []
  );

  // 处理鼠标/触摸事件
  const handleStart = useCallback(
    (clientX: number, clientY: number) => {
      const color = getColorFromPosition(clientX, clientY);
      if (!color) return;

      // 判断点击位置更接近哪个颜色点
      const pos1 = getPositionFromColor(color1);
      const pos2 = getPositionFromColor(color2);

      if (pos1 && pos2) {
        const dist1 = Math.sqrt(
          Math.pow(clientX - (canvasRef.current?.getBoundingClientRect().left || 0) - pos1.x, 2) +
            Math.pow(clientY - (canvasRef.current?.getBoundingClientRect().top || 0) - pos1.y, 2)
        );
        const dist2 = Math.sqrt(
          Math.pow(clientX - (canvasRef.current?.getBoundingClientRect().left || 0) - pos2.x, 2) +
            Math.pow(clientY - (canvasRef.current?.getBoundingClientRect().top || 0) - pos2.y, 2)
        );

        if (dist1 < 30 || dist2 < 30) {
          setIsDragging(dist1 < dist2 ? 'color1' : 'color2');
        } else {
          // 如果点击空白处，移动最近的颜色点
          setIsDragging(dist1 < dist2 ? 'color1' : 'color2');
          if (dist1 < dist2) {
            onColor1Change(color);
          } else {
            onColor2Change(color);
          }
        }
      }
    },
    [color1, color2, getColorFromPosition, getPositionFromColor, onColor1Change, onColor2Change]
  );

  const handleMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!isDragging) {
        // 仅显示悬停颜色
        const color = getColorFromPosition(clientX, clientY);
        setHoveredColor(color);
        return;
      }

      const color = getColorFromPosition(clientX, clientY);
      if (color) {
        if (isDragging === 'color1') {
          onColor1Change(color);
          // 推荐模式下，自动更新第二个颜色
          if (mode === 'recommend') {
            const recommendation = getRecommendedGradientPair(color);
            onColor2Change(recommendation.color2);
          }
        } else {
          onColor2Change(color);
        }
      }
    },
    [isDragging, getColorFromPosition, onColor1Change, onColor2Change, mode]
  );

  const handleEnd = useCallback(() => {
    setIsDragging(null);
  }, []);

  // 鼠标事件
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX, e.clientY);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY);
  };

  const onMouseUp = () => {
    handleEnd();
  };

  const onMouseLeave = () => {
    setHoveredColor(null);
    handleEnd();
  };

  // 触摸事件
  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleStart(touch.clientX, touch.clientY);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  };

  const onTouchEnd = () => {
    handleEnd();
  };

  // 初始绘制和重绘
  useEffect(() => {
    drawColorWheel();
  }, [drawColorWheel]);

  // 获取颜色点位置
  const pos1 = getPositionFromColor(color1);
  const pos2 = getPositionFromColor(color2);

  return (
    <div
      ref={containerRef}
      className={cn('relative select-none', className)}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
    >
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="cursor-crosshair rounded-full"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      />

      {/* 颜色1指示器 */}
      {pos1 && (
        <div
          className="absolute w-6 h-6 rounded-full border-3 border-white shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-transform"
          style={{
            left: pos1.x,
            top: pos1.y,
            backgroundColor: color1,
            boxShadow: `0 0 0 2px ${color1}, 0 4px 12px rgba(0,0,0,0.3)`,
            zIndex: isDragging === 'color1' ? 20 : 10,
            transform: `translate(-50%, -50%) scale(${isDragging === 'color1' ? 1.2 : 1})`,
          }}
        />
      )}

      {/* 颜色2指示器 */}
      {pos2 && (
        <div
          className="absolute w-6 h-6 rounded-full border-3 border-white shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-transform"
          style={{
            left: pos2.x,
            top: pos2.y,
            backgroundColor: color2,
            boxShadow: `0 0 0 2px ${color2}, 0 4px 12px rgba(0,0,0,0.3)`,
            zIndex: isDragging === 'color2' ? 20 : 10,
            transform: `translate(-50%, -50%) scale(${isDragging === 'color2' ? 1.2 : 1})`,
          }}
        />
      )}

      {/* 连接线 */}
      {pos1 && pos2 && (
        <svg
          className="absolute inset-0 pointer-events-none"
          width={280}
          height={280}
        >
          <line
            x1={pos1.x}
            y1={pos1.y}
            x2={pos2.x}
            y2={pos2.y}
            stroke="rgba(0,0,0,0.2)"
            strokeWidth={2}
            strokeDasharray="4,4"
          />
        </svg>
      )}

      {/* 悬停提示 */}
      {hoveredColor && !isDragging && (
        <div
          className="absolute px-2 py-1 bg-black/80 text-white text-xs rounded pointer-events-none transform -translate-x-1/2 -translate-y-full -mt-2"
          style={{
            left: pos1 && pos2 ? undefined : '50%',
            top: '0',
          }}
        >
          {hoveredColor.toUpperCase()}
        </div>
      )}
    </div>
  );
}
