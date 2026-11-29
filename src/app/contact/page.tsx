'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Sections';
import { portfolio } from '@/config/portfolio';

const schema = z.object({ name: z.string().min(2, 'Please enter your name.'), email: z.string().email('Enter a valid email address.'), subject: z.string().min(3, 'Please add a subject.'), message: z.string().min(15, 'Your message needs a little more detail.') });
type FormData = z.infer<typeof schema>;
export default function ContactPage() {
 const [sent, setSent] = useState(false); const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });
 const submit = async (data: FormData) => { const body = `From: ${data.name} (${data.email})\n\n${data.message}`; window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`; setSent(true); };
 return <><Navbar/><main className="contact-page"><div className="contact-backdrop"><div className="moon"/><div className="castle-tower tower-one"/><div className="lantern l-one"/><div className="lantern l-two"/></div><div className="contact-wrap"><Link className="back-link" href="/#home"><ArrowLeft size={16}/> Back to home</Link><div className="contact-title"><p className="eyebrow">A NEW STORY BEGINS HERE</p><h1>Let’s create something <em>extraordinary.</em></h1><p>Have an idea taking shape, a challenge to solve, or just want to connect? I’d love to hear from you.</p></div><div className="contact-columns"><aside className="contact-aside"><div className="aside-ornament">✧</div><h2>Every great journey<br/>starts with a conversation.</h2><p>Tell me a little about what you’re imagining. I usually reply within a couple of days.</p><a href={`mailto:${portfolio.email}`}><Mail size={17}/>{portfolio.email}</a><div className="contact-socials"><a href={portfolio.socials[0].href}><Github/> GitHub</a><a href={portfolio.socials[1].href}><Linkedin/> LinkedIn</a></div></aside><form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>{sent && <div className="form-success" role="status">Your email draft is ready. Thanks for reaching out!</div>}<label>Name<input {...register('name')} placeholder="Your name" autoComplete="name"/>{errors.name && <small>{errors.name.message}</small>}</label><label>Email<input {...register('email')} placeholder="you@example.com" autoComplete="email"/>{errors.email && <small>{errors.email.message}</small>}</label><label>Subject<input {...register('subject')} placeholder="What would you like to discuss?"/>{errors.subject && <small>{errors.subject.message}</small>}</label><label>Message<textarea {...register('message')} rows={5} placeholder="Tell me a little about your project…"/>{errors.message && <small>{errors.message.message}</small>}</label><button className="button-primary" disabled={isSubmitting} type="submit">{isSubmitting ? 'Preparing…' : 'Send Message'} <Send size={16}/></button><p className="form-note">This form opens your email app with a prepared message.</p></form></div><Link className="contact-next" href="/#projects">Or take a look at my work <ArrowRight size={16}/></Link></div></main><Footer/></>;
}
