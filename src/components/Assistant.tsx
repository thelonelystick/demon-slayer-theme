'use client';
import { useState } from 'react';
import { MessageCircle, X, Send, Mic } from 'lucide-react';
import { themes, useSite, type ThemeId } from './SiteProvider';

type SpeechResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type SpeechRecognitionLike = { lang: string; onresult: ((event: SpeechResultEvent) => void) | null; onerror: (() => void) | null; start: () => void };
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
export function Assistant() {
 const [open, setOpen] = useState(false); const [text, setText] = useState(''); const [reply, setReply] = useState('Ask me to explore a section or change my breathing style.'); const { setTheme } = useSite();
 const run = (input: string) => { const q = input.toLowerCase(); const found = themes.find(t => q.includes(t.label.toLowerCase())); if (found) { setTheme(found.id as ThemeId); setReply(`${found.hint} selected. The castle is shifting around you.`); return; }
   const section = ['about','skills','projects','experience','contact'].find(s => q.includes(s)); if (section) { document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }); setReply(`Taking you to ${section}.`); return; } setReply('Try “show projects”, “change to water”, or “contact”.'); };
 const listen = () => { const Speech = (window as Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition || (window as Window & { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition; if (!Speech) { setReply('Speech input is not supported here. Type a command instead.'); return; } const rec = new Speech(); rec.lang = 'en-US'; rec.onresult = e => run(e.results[0][0].transcript); rec.onerror = () => setReply('I couldn’t hear that. Try typing your command.'); rec.start(); };
 return <><button className="assistant-fab" aria-label="Open castle assistant" onClick={() => setOpen(true)}><MessageCircle size={20}/><span>Need a guide?</span></button>{open && <div className="assistant-panel"><div className="assistant-head"><span className="spirit">狐</span><div><b>Castle Spirit</b><small>Here to guide your journey</small></div><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18}/></button></div><p className="assistant-reply">{reply}</p><div className="assistant-suggestions">{['Show projects','About me','Change to mist'].map(s => <button key={s} onClick={() => run(s)}>{s}</button>)}</div><form onSubmit={e => { e.preventDefault(); run(text); setText(''); }}><input value={text} onChange={e => setText(e.target.value)} placeholder="Ask the castle…" aria-label="Assistant command"/><button type="button" aria-label="Speak command" onClick={listen}><Mic size={17}/></button><button type="submit" aria-label="Send command"><Send size={16}/></button></form></div>}</>;
}
