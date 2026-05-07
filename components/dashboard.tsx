'use client';

import { CalendarDays, CheckCircle2, MessageCircle, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ThemeSwitch } from './theme-switch';

type RSVP = 'present' | 'absent' | 'maybe';

type EventItem = {
  id: number;
  title: string;
  date: string;
  location: string;
  rsvp: RSVP;
};

const initialEvents: EventItem[] = [
  { id: 1, title: 'Entraînement collectif', date: '2026-05-10 19:00', location: 'Stade Nord', rsvp: 'present' },
  { id: 2, title: 'Match championnat', date: '2026-05-12 20:30', location: 'Arena Centrale', rsvp: 'maybe' },
  { id: 3, title: 'Réunion tactique', date: '2026-05-14 18:30', location: 'Club House', rsvp: 'absent' }
];

const announcements = [
  'Nouveau module IA: suggestions de compo selon disponibilité.',
  'Canal vocal équipe disponible dans chaque événement.',
  'Rappel auto 24h avant chaque match.'
];

export function Dashboard() {
  const [events, setEvents] = useState(initialEvents);

  useEffect(() => {
    gsap.fromTo('.hero-card', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' });
  }, []);

  const stats = useMemo(() => {
    const present = events.filter((e) => e.rsvp === 'present').length;
    return {
      events: events.length,
      present,
      participation: Math.round((present / events.length) * 100)
    };
  }, [events]);

  const setRSVP = (id: number, rsvp: RSVP) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, rsvp } : event)));
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-8 p-6 md:p-10">
      <header className="hero-card rounded-3xl border border-emerald-300/30 bg-[var(--card)] p-6 shadow-sm">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-500">Sportlify v1</p>
            <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Gestion d'équipe nouvelle génération</h1>
          </div>
          <ThemeSwitch />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard icon={CalendarDays} label="Évènements" value={stats.events} />
          <StatCard icon={Users} label="Présences" value={stats.present} />
          <StatCard icon={CheckCircle2} label="Taux participation" value={`${stats.participation}%`} />
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-emerald-300/20 bg-[var(--card)] p-6">
          <h2 className="text-xl font-semibold">Planning & RSVP</h2>
          {events.map((event, i) => (
            <motion.article
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.06 }}
              key={event.id}
              className="rounded-2xl border border-emerald-300/20 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-medium">{event.title}</h3>
                  <p className="text-sm opacity-70">{event.date} • {event.location}</p>
                </div>
                <div className="flex gap-2 text-sm">
                  {(['present', 'maybe', 'absent'] as RSVP[]).map((value) => (
                    <button
                      key={value}
                      onClick={() => setRSVP(event.id, value)}
                      className={`rounded-full px-3 py-1 transition ${event.rsvp === value ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 text-emerald-500'}`}
                    >
                      {value === 'present' ? 'Présent' : value === 'maybe' ? 'Peut-être' : 'Absent'}
                    </button>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <aside className="space-y-4 rounded-3xl border border-emerald-300/20 bg-[var(--card)] p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><MessageCircle className="h-5 w-5 text-emerald-500" /> Fil d'actu équipe</h2>
          {announcements.map((item) => (
            <div key={item} className="rounded-xl bg-emerald-500/10 p-3 text-sm">{item}</div>
          ))}
        </aside>
      </section>
    </main>
  );
}

type StatProps = { icon: React.ElementType; label: string; value: string | number };

function StatCard({ icon: Icon, label, value }: StatProps) {
  return (
    <div className="rounded-2xl border border-emerald-300/20 p-4">
      <Icon className="mb-2 h-5 w-5 text-emerald-500" />
      <p className="text-sm opacity-70">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
