'use client';
import { ArrowDown, ArrowRight, Code2, Layers3, UsersRound, Github, Linkedin, Youtube, Mail } from 'lucide-react';
import Link from 'next/link';
import { portfolio } from '@/config/portfolio';
import { themes, useSite } from './SiteProvider';
import { CharacterStage } from './CharacterStage';

export function Hero() {
 const { theme } = useSite(); const active = themes.find(item => item.id === theme)!;
 return <section className="hero" id="home"><div className="castle-backdrop" aria-hidden="true"><div className="moon"/><div className="castle-tower tower-one"/><div className="castle-tower tower-two"/><div className="castle-tower tower-three"/><div className="bridge bridge-one"/><div className="bridge bridge-two"/><div className="lantern l-one"/><div className="lantern l-two"/><div className="lantern l-three"/><div className="petals">✿　　✿　　✿</div></div>
  <div className="hero-side-seal"><span>開<br/>発<br/>者</span><small>DEVELOPER</small></div>
  <div className="hero-copy"><p className="eyebrow">A DEVELOPER’S BREATHING STYLE</p><h1>I’m <span>Demons</span><em>Layer</em></h1><h2>{portfolio.role}</h2><p className="hero-description">Crafting immersive web experiences that blend code, design, and anime-inspired creativity.</p><div className="hero-ctas"><a className="button-primary" href="#projects">View My Work <ArrowRight size={19}/></a><Link className="button-secondary" href="/contact"><Mail size={17}/> Contact Me</Link></div>
   <div className="hero-stats"><div><Code2/><b>Thoughtful</b><small>Engineering</small></div><div><Layers3/><b>Selected</b><small>Creative Work</small></div><div><UsersRound/><b>Open</b><small>To Collaborate</small></div></div>
   <div className="social-row">{portfolio.socials.map((s, i) => {const Icon=[Github,Linkedin,Mail][i]||Mail; return <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer"><Icon size={17}/></a>;})}<a href="https://youtube.com" aria-label="YouTube"><Youtube size={17}/></a></div>
  </div><CharacterStage/>
  <div className="character-identity" aria-live="polite"><span className="identity-icon">{active.icon}</span><b>{active.character}</b><small>{active.hint}</small><em>Supplied character illustration</em></div><div className="theme-caption">CURRENT STYLE <b>{theme.toUpperCase()} BREATHING</b></div><a className="scroll-cue" href="#about"><span><ArrowDown size={15}/></span><small>Scroll to Explore</small></a>
 </section>;
}
