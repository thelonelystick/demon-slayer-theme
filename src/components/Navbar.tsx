'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Volume2, VolumeX, Mic2 } from 'lucide-react';
import { ThemeMenu } from './ThemeMenu';
import { useSite } from './SiteProvider';

const links = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '/contact']];
export function Navbar() {
  const [open, setOpen] = useState(false); const { sound, setSound, playTone } = useSite();
  return <header className="navbar"><Link className="brand" href="/#home" aria-label="DemonsLayer home"><span className="brand-mark">滅</span><span className="brand-copy"><b>Demons<span>Layer</span></b><small>CREATIVE DEVELOPER</small></span></Link>
    <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([label, href], i) => <Link key={label} href={href} className={i === 0 ? 'nav-active' : ''} onClick={() => setOpen(false)}>{label}</Link>)}</nav>
    <div className="nav-actions"><ThemeMenu/><button className="icon-button" aria-label={sound ? 'Mute sound' : 'Enable sound'} onClick={() => { setSound(!sound); if (!sound) playTone(500, .08); }}>{sound ? <Volume2 size={19}/> : <VolumeX size={19}/>}</button><a className="talk-button" href="/contact"><Mic2 size={16}/><span>Talk to Me</span></a></div>
  </header>;
}
