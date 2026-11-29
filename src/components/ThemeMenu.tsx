'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { themes, useSite } from './SiteProvider';

export function ThemeMenu() {
  const [open, setOpen] = useState(false); const { theme, setTheme, playTone } = useSite();
  const active = themes.find(t => t.id === theme)!;
  return <div className="theme-wrap">
    <button className="theme-trigger" aria-expanded={open} onClick={() => setOpen(v => !v)}><span className="theme-flare">{active.icon}</span><span className="theme-trigger-label">{active.hint}</span><ChevronDown size={14}/></button>
    {open && <><button className="dismiss-layer" aria-label="Close theme menu" onClick={() => setOpen(false)} /><div className="theme-popover" role="dialog" aria-label="Breathing style themes"><div className="popover-title"><span className="mini-seal">✺</span><div><strong>Breathing Style Themes</strong><small>Choose the atmosphere of your visit.</small></div></div><div className="theme-grid">{themes.map(t => <button key={t.id} className={`theme-choice ${theme === t.id ? 'selected' : ''}`} style={{ '--theme-color': t.color } as React.CSSProperties} onClick={() => { setTheme(t.id); playTone(300 + themes.indexOf(t) * 35, .22); setOpen(false); }}><span>{t.icon}</span><b>{t.label}</b><small>Breathing</small></button>)}</div></div></>}
  </div>;
}
