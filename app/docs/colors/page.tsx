'use client'

import React, { useState } from 'react';
import { Check, Copy, Palette, Download, Eye, Moon, Sun, Accessibility, Users, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const ColorPalette = () => {
  const [copiedColor, setCopiedColor] = useState('');
  const [format, setFormat] = useState('hex');
  const [searchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState<'all' | keyof typeof colorPalettes>('all');
  const [showColorInfo, setShowColorInfo] = useState<string | null>(null);

  const colorPalettes = {
    brand: {
      name: 'Brand Colors',
      description: 'Official UX4G brand identity colors for government services',
      icon: <Palette className="w-6 h-6" />,
      palettes: {
        primary: {
          name: 'Primary Blue',
          colors: {
            '50': '#EFF6FF', '100': '#DBEAFE', '200': '#BFDBFE', '300': '#93C5FD',
            '400': '#60A5FA', '500': '#3B82F6', '600': '#2563EB', '700': '#1D4ED8',
            '800': '#1E40AF', '900': '#1E3A8A',
          }
        },
        secondary: {
          name: 'Secondary Purple',
          colors: {
            '50': '#F5F3FF', '100': '#EDE9FE', '200': '#DDD6FE', '300': '#C4B5FD',
            '400': '#A78BFA', '500': '#8B5CF6', '600': '#7C3AED', '700': '#6D28D9',
            '800': '#5B21B6', '900': '#4C1D95',
          }
        }
      }
    },
    semantic: {
      name: 'Semantic Colors',
      description: 'Colors that convey specific meaning in government interfaces',
      icon: <FileText className="w-6 h-6" />,
      palettes: {
        success: {
          name: 'Success & Approval',
          colors: {
            '50': '#ECFDF5', '100': '#D1FAE5', '200': '#A7F3D0', '300': '#6EE7B7',
            '400': '#34D399', '500': '#10B981', '600': '#059669', '700': '#047857',
            '800': '#065F46', '900': '#064E3B',
          }
        },
        warning: {
          name: 'Warning & Attention',
          colors: {
            '50': '#FFFBEB', '100': '#FEF3C7', '200': '#FDE68A', '300': '#FCD34D',
            '400': '#FBBF24', '500': '#F59E0B', '600': '#D97706', '700': '#B45309',
            '800': '#92400E', '900': '#78350F',
          }
        },
        danger: {
          name: 'Error & Critical',
          colors: {
            '50': '#FEF2F2', '100': '#FEE2E2', '200': '#FECACA', '300': '#FCA5A5',
            '400': '#F87171', '500': '#EF4444', '600': '#DC2626', '700': '#B91C1C',
            '800': '#991B1B', '900': '#7F1D1D',
          }
        },
        info: {
          name: 'Information & Neutral',
          colors: {
            '50': '#EFF6FF', '100': '#DBEAFE', '200': '#BFDBFE', '300': '#93C5FD',
            '400': '#60A5FA', '500': '#3B82F6', '600': '#2563EB', '700': '#1D4ED8',
            '800': '#1E40AF', '900': '#1E3A8A',
          }
        }
      }
    },
    neutral: {
      name: 'Neutral Colors',
      description: 'Foundation colors for text, backgrounds, and borders',
      icon: <Users className="w-6 h-6" />,
      palettes: {
        gray: {
          name: 'Cool Gray',
          colors: {
            '50': '#F9FAFB', '100': '#F3F4F6', '200': '#E5E7EB', '300': '#D1D5DB',
            '400': '#9CA3AF', '500': '#6B7280', '600': '#4B5563', '700': '#374151',
            '800': '#1F2937', '900': '#111827',
          }
        },
        accessibility: {
          name: 'High Contrast',
          colors: {
            '50': '#FAFAFA', '100': '#F5F5F5', '200': '#E5E5E5', '300': '#D4D4D4',
            '400': '#A3A3A3', '500': '#737373', '600': '#525252', '700': '#404040',
            '800': '#262626', '900': '#171717',
          }
        }
      }
    }
  };

  const convertColor = (hex: string, targetFormat: string, shade: string, colorName: string) => {
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : null;
    };

    const hexToHsl = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      if (!result) return null;
      
      let r = parseInt(result[1], 16) / 255;
      let g = parseInt(result[2], 16) / 255;
      let b = parseInt(result[3], 16) / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h = 0, s
      const l = (max + min) / 2; // Initialize h to 0
      
      if (max === min) {
        h = s = 0;
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
          case g: h = ((b - r) / d + 2) / 6; break;
          case b: h = ((r - g) / d + 4) / 6; break;
          default: h = 0; // Add default case for safety
        }
      }
      return `${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`;
    };

    switch (targetFormat) {
      case 'hex': return hex.toUpperCase();
      case 'rgb': return `rgb(${hexToRgb(hex)})`;
      case 'hsl': return `hsl(${hexToHsl(hex)})`;
      case 'css': return `--${colorName}-${shade}`;
      case 'tailwind': return `${colorName}-${shade}`;
      default: return hex;
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedColor(text);
      setTimeout(() => setCopiedColor(''), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const isLightColor = (hex: string) => {
    const rgb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!rgb) return true;
    const r = parseInt(rgb[1], 16);
    const g = parseInt(rgb[2], 16);
    const b = parseInt(rgb[3], 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128;
  };

  const getContrastRatio = (hex1: string, hex2: string) => {
    const getLuminance = (hex: string) => {
      const rgb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      if (!rgb) return 0;
      const [r, g, b] = [parseInt(rgb[1], 16), parseInt(rgb[2], 16), parseInt(rgb[3], 16)]
        .map(c => c / 255)
        .map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    
    const l1 = getLuminance(hex1);
    const l2 = getLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  };

  const exportPalette = () => {
    const cssVars: string[] = [];
    Object.values(colorPalettes).forEach(category => {
      Object.entries(category.palettes).forEach(([paletteName, palette]) => {
        Object.entries(palette.colors).forEach(([shade, hex]) => {
          cssVars.push(`  --${paletteName}-${shade}: ${hex};`);
        });
      });
    });
    
    const css = `:root {\n${cssVars.join('\n')}\n}`;
    
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ux4g-color-palette.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredPalettes = Object.entries(colorPalettes).filter(([key, category]) => {
    if (selectedPalette !== 'all' && key !== selectedPalette) return false;
    if (!searchTerm) return true;
    return category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           Object.keys(category.palettes).some(p => p.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const cardClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgClass}`}>
      {/* Header */}
      <div className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${darkMode ? 'bg-gray-900/90 border-gray-700' : 'bg-white/90 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href="/docs" 
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Docs</span>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className={`text-2xl font-bold ${textClass}`}>UX4G Color System</h1>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Accessible color palette for government services</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Format Selector */}
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                <option value="hex">HEX</option>
                <option value="rgb">RGB</option>
                <option value="hsl">HSL</option>
                <option value="css">CSS Variables</option>
                <option value="tailwind">Tailwind</option>
              </select>
              
              {/* Export Button */}
              <button
                onClick={exportPalette}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Export CSS</span>
              </button>
              
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg border transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-gray-600 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'}`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs - Remove search input */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex space-x-2 mb-8">
          {['all', ...Object.keys(colorPalettes)].map((key) => (
            <button
              key={key}
              onClick={() => setSelectedPalette(key as 'all' | keyof typeof colorPalettes)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedPalette === key
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {key === 'all' ? 'All Colors' : colorPalettes[key as keyof typeof colorPalettes].name}
            </button>
          ))}
        </div>

        {/* Global Accessibility Note */}
        <div className={`mb-12 p-6 rounded-2xl border ${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'}`}>
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${darkMode ? 'bg-blue-800' : 'bg-blue-100'}`}>
                <Accessibility className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Accessibility Compliance</h3>
              <p className={`${darkMode ? 'text-blue-300' : 'text-blue-800'} text-base leading-relaxed`}>
                All colors in this palette meet WCAG 2.1 Level AA contrast requirements when used with appropriate text colors. 
                This ensures optimal readability and accessibility for all users, including those with visual impairments.
              </p>
              <div className={`mt-3 text-sm ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
                ✓ Designed for inclusive government digital services
              </div>
            </div>
          </div>
        </div>

        {/* Color Categories */}
        <div className="space-y-16">
          {filteredPalettes.map(([categoryKey, category]) => (
            <div key={categoryKey}>
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="text-blue-600">
                    {category.icon}
                  </div>
                  <h2 className={`text-3xl font-bold ${textClass}`}>{category.name}</h2>
                </div>
                <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {category.description}
                </p>
              </div>

              <div className="grid gap-8">
                {Object.entries(category.palettes).map(([paletteKey, palette]) => (
                  <div key={paletteKey} className={`rounded-2xl border p-6 transition-all duration-300 ${cardClass} hover:shadow-xl`}>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className={`text-xl font-semibold ${textClass}`}>{palette.name}</h3>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setShowColorInfo(showColorInfo === paletteKey ? null : paletteKey)}
                          className={`flex items-center space-x-2 px-3 py-1 rounded-lg transition-colors duration-300 ${
                            showColorInfo === paletteKey
                              ? 'bg-blue-100 text-blue-800'
                              : darkMode
                              ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                          }`}
                        >
                          <Eye className="w-4 h-4" />
                          <span className="text-sm">Details</span>
                        </button>
                      </div>
                    </div>

                    {showColorInfo === paletteKey && (
                      <div className={`p-4 rounded-lg border mb-6 ${darkMode ? 'bg-gray-900/50 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="grid grid-cols-5 lg:grid-cols-10 gap-4 text-xs">
                          {Object.entries(palette.colors).map(([shade, hex]) => {
                            const contrastRatio = getContrastRatio(hex, '#FFFFFF');
                            const rgbValue = convertColor(hex, 'rgb', shade, paletteKey).replace('rgb(', '').replace(')', '');

                            return (
                              <div key={shade}>
                                <div className={`font-bold ${textClass}`}>{paletteKey}-{shade}</div>
                                <div className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                                  <div>HEX: {hex.toUpperCase()}</div>
                                  <div>RGB: {rgbValue}</div>
                                  <div>Contrast: {contrastRatio.toFixed(1)}:1</div>
                                  <div className={`${contrastRatio >= 4.5 ? 'text-green-600' : contrastRatio >= 3 ? 'text-yellow-600' : 'text-red-600'}`}>
                                    {contrastRatio >= 4.5 ? '✓ WCAG AA' : contrastRatio >= 3 ? '⚠ WCAG A' : '✗ Poor contrast'}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
                      {Object.entries(palette.colors).map(([shade, hex]) => {
                        const colorValue = convertColor(hex, format, shade, paletteKey);
                        const isLight = isLightColor(hex);
                        
                        return (
                          <div key={shade} className="group relative">
                            <button
                              onClick={() => copyToClipboard(colorValue)}
                              className="w-full aspect-square rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-110 hover:z-10 relative overflow-hidden group"
                              style={{ backgroundColor: hex }}
                              title={`${paletteKey}-${shade}: ${colorValue}`}
                            >
                              {/* Shade label */}
                              <div className={`absolute top-2 left-2 text-xs font-medium ${isLight ? 'text-gray-900' : 'text-white'} opacity-70 group-hover:opacity-100 transition-opacity duration-300`}>
                                {shade}
                              </div>
                              
                              {/* Copy icon */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {copiedColor === colorValue ? (
                                  <div className={`p-2 rounded-lg bg-black/20 backdrop-blur-sm`}>
                                    <Check className={`w-5 h-5 ${isLight ? 'text-gray-900' : 'text-white'}`} />
                                  </div>
                                ) : (
                                  <div className={`p-2 rounded-lg bg-black/20 backdrop-blur-sm`}>
                                    <Copy className={`w-5 h-5 ${isLight ? 'text-gray-900' : 'text-white'}`} />
                                  </div>
                                )}
                              </div>
                              
                              {/* Color value */}
                              <div className={`absolute bottom-2 left-2 right-2 text-xs font-mono ${isLight ? 'text-gray-900' : 'text-white'} opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate`}>
                                {format === 'hex' ? hex.toUpperCase() : colorValue}
                              </div>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Copy notification */}
      {copiedColor && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2 animate-pulse">
          <Check className="w-5 h-5" />
          <span>Copied: {copiedColor}</span>
        </div>
      )}
    </div>
  );
};

export default ColorPalette;
