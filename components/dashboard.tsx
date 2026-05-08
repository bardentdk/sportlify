'use client';

import { CalendarDays, CheckCircle2, Clock3, MapPin, MessageCircle, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ThemeSwitch } from './theme-switch';

type RSVP = 'present' | 'absent' | 'maybe';

type EventItem = {
  id: number;
  title: string;
  date: string;
  hour: string;
  location: string;
  type: 'training' | 'match' | 'meeting';
  rsvp: RSVP;
};

const initialEvents: EventItem[] = [
  { id: 1, title: 'Entraînement intensif', date: 'Lun 10 mai', hour: '19:00', location: 'Stade Nord', type: 'training', rsvp: 'present' },
  { id: 2, title: 'Match championnat', date: 'Mer 12 mai', hour: '20:30', location: 'Arena Centrale', type: 'match', rsvp: 'maybe' },
  { id: 3, title: 'Brief tactique', date: 'Ven 14 mai', hour: '18:30', location: 'Club House', type: 'meeting', rsvp: 'absent' }
];

const announcements = [
  'Nouveau module IA: suggestions de composition selon les disponibilités.',
  'Un canal vocal est ouvert automatiquement dans chaque événement.',
  'Les rappels de présence partent 24h avant le coup d’envoi.'
];

export function Dashboard() {
  const [events, setEvents] = useState(initialEvents);

  useEffect(() => {
    gsap.fromTo('.hero-card', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' });
  }, []);

  const stats = useMemo(() => {
    const present = events.filter((event) => event.rsvp === 'present').length;
    const maybe = events.filter((event) => event.rsvp === 'maybe').length;
    return {
      events: events.length,
      present,
      maybe,
      participation: Math.round((present / events.length) * 100)
    };
  }, [events]);

  const setRSVP = (id: number, rsvp: RSVP) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, rsvp } : event)));
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-8 p-5 md:p-10">
      <header className="hero-card rounded-3xl border border-emerald-300/30 bg-[var(--card)] p-6 shadow-sm">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-500">Sportlify v1</p>
            <h1 className="mt-2 text-3xl font-semibold md:text-4xl">La plateforme d’équipe plus smart que SportEasy</h1>
            <p className="mt-2 max-w-2xl text-sm opacity-75">Planifie vos événements, pilotez vos présences, centralisez la communication et anticipez la perf collective.</p>
          </div>
          <ThemeSwitch />
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard icon={CalendarDays} label="Évènements" value={stats.events} />
          <StatCard icon={Users} label="Présents" value={stats.present} />
          <StatCard icon={Clock3} label="En attente" value={stats.maybe} />
          <StatCard icon={CheckCircle2} label="Participation" value={`${stats.participation}%`} />
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-emerald-300/20 bg-[var(--card)] p-6">
          <h2 className="text-xl font-semibold">Planning interactif</h2>
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className="rounded-2xl border border-emerald-300/20 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-1 inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-600">
                    {event.type === 'training' ? 'Entraînement' : event.type === 'match' ? 'Match' : 'Réunion'}
                  </p>
                  <h3 className="font-medium">{event.title}</h3>
                  <p className="mt-1 flex items-center gap-3 text-sm opacity-70">
                    <span className="inline-flex items-center gap-1"><Clock3 className="h-4 w-4" />{event.date} • {event.hour}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{event.location}</span>
                  </p>
                </div>
                <div className="flex gap-2 text-sm">
                  {(['present', 'maybe', 'absent'] as RSVP[]).map((value) => (
                    <button
                      key={value}
                      onClick={() => setRSVP(event.id, value)}
                      className={`rounded-full px-3 py-1 transition ${
                        event.rsvp === value ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20'
                      }`}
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
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <MessageCircle className="h-5 w-5 text-emerald-500" />
            Communication équipe
          </h2>
          {announcements.map((item) => (
            <div key={item} className="rounded-xl bg-emerald-500/10 p-3 text-sm">
              {item}
            </div>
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
