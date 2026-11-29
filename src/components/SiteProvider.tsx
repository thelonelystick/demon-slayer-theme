'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const themes = [
  { id: 'water', label: 'Water', character: 'Giyu Tomioka', icon: '〰', color: '#59c9f5', hint: 'Water Breathing' },
  { id: 'flame', label: 'Flame', character: 'Kyojuro Rengoku', icon: '♨', color: '#ff543e', hint: 'Flame Breathing' },
  { id: 'thunder', label: 'Thunder', character: 'Zenitsu Agatsuma', icon: 'ϟ', color: '#ffc24a', hint: 'Thunder Breathing' },
  { id: 'wind', label: 'Wind', character: 'Sanemi Shinazugawa', icon: '≋', color: '#70d6a3', hint: 'Wind Breathing' },
  { id: 'mist', label: 'Mist', character: 'Muichiro Tokito', icon: '☁', color: '#c6a8ff', hint: 'Mist Breathing' },
  { id: 'sun', label: 'Sun', character: 'Tanjiro Kamado', icon: '☼', color: '#ffca68', hint: 'Sun Breathing' },
  { id: 'insect', label: 'Insect', character: 'Shinobu Kocho', icon: '✿', color: '#e395ff', hint: 'Insect Breathing' },
  { id: 'beast', label: 'Beast', character: 'Inosuke Hashibira', icon: '✦', color: '#78b9ff', hint: 'Beast Breathing' },
  { id: 'stone', label: 'Stone', character: 'Gyomei Himejima', icon: '△', color: '#d6b89d', hint: 'Stone Breathing' },
  { id: 'love', label: 'Love', character: 'Mitsuri Kanroji', icon: '♡', color: '#f184b2', hint: 'Love Breathing' },
  { id: 'serpent', label: 'Serpent', character: 'Obanai Iguro', icon: '〽', color: '#48bb83', hint: 'Serpent Breathing' },
  { id: 'flower', label: 'Flower', character: 'Kanae Kocho', icon: '❀', color: '#c69be9', hint: 'Flower Breathing' },
] as const;
export type ThemeId = typeof themes[number]['id'];
type SiteContextValue = { theme: ThemeId; setTheme: (theme: ThemeId) => void; sound: boolean; setSound: (v: boolean) => void; playTone: (freq?: number, duration?: number) => void };
const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>('flame');
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('dl-theme') as ThemeId | null;
    if (saved && themes.some(t => t.id === saved)) setTheme(saved);
    setSound(localStorage.getItem('dl-sound') === 'on');
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('dl-theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('dl-sound', sound ? 'on' : 'off'); }, [sound]);
  const playTone = useCallback((freq = 420, duration = 0.1) => {
    if (!sound || typeof window === 'undefined') return;
    try {
      const ctx = new AudioContext(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(Math.max(90, freq * .65), ctx.currentTime + duration);
      gain.gain.setValueAtTime(.045, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + duration); osc.onended = () => void ctx.close();
    } catch { /* Audio is an optional enhancement. */ }
  }, [sound]);
  const value = useMemo(() => ({ theme, setTheme, sound, setSound, playTone }), [theme, sound, playTone]);
  return <SiteContext.Provider value={value}><div className="site-root">{children}</div></SiteContext.Provider>;
}
export function useSite() { const value = useContext(SiteContext); if (!value) throw new Error('useSite must be used inside SiteProvider'); return value; }
