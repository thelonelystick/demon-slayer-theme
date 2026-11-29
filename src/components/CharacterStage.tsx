'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { characters } from '@/config/characters';
import { useSite } from './SiteProvider';

export function CharacterStage() {
  const { theme, playTone } = useSite();
  const profile = characters[theme];
  const [available, setAvailable] = useState<Record<string, boolean>>({});
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setPointer({ x: 0, y: 0 }); playTone(620, .16); }, [theme, playTone]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: ((event.clientX - rect.left) / rect.width - .5) * 5, y: ((event.clientY - rect.top) / rect.height - .5) * -4 });
  };
  // Images are assumed available until their own request fails; previously this
  // defaulted false and permanently rendered the fallback without ever trying.
  const hasImage = available[profile.image] !== false;
  return <div className={`character-stage effect-${profile.effect}`} onPointerMove={onMove} onPointerLeave={() => setPointer({ x: 0, y: 0 })} style={{ '--character-accent': profile.accent, '--pointer-x': `${pointer.x}deg`, '--pointer-y': `${pointer.y}deg` } as React.CSSProperties} aria-label={`${profile.name}, ${theme} style character artwork`}>
    <div className="stage-fog"/><div className="stage-particles" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{'--i':i} as React.CSSProperties}/>)}</div>
    <AnimatePresence initial={false} mode="sync"><motion.div key={profile.theme} className="character-layer" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .42, ease: [ .22, .7, .2, 1 ] }}>
      {hasImage ? <Image src={profile.image} alt={`Character illustration of ${profile.name}`} width={profile.width} height={profile.height} priority unoptimized onError={() => setAvailable(v=>({...v,[profile.image]:false}))} className={`licensed-character ${profile.cutout ? 'is-cutout' : 'is-framed'}`} style={{objectPosition:profile.position,transform:`scale(${profile.scale})`}}/> : <div className="character-fallback"><span className="fallback-glyph">{theme==='flame'?'火':theme==='water'?'水':theme==='mist'?'霞':theme==='thunder'?'雷':theme==='wind'?'風':theme==='sun'?'日':theme==='insect'?'蟲':theme==='beast'?'獣':theme==='love'?'恋':theme==='serpent'?'蛇':theme==='flower'?'花':'岩'}</span><span className="fallback-silhouette"/><div><b>{profile.name}</b><small>Character artwork unavailable</small></div></div>}
    </motion.div></AnimatePresence>
    <div className="stage-energy energy-one"/><div className="stage-energy energy-two"/><span className="stage-label">{profile.name} <small>· {theme.toUpperCase()} BREATHING</small></span>
  </div>;
}
