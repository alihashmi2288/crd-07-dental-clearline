'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { AppConfig } from '@/utils/AppConfig';
import {
  CLINIC_HOURS,
  DOCTORS,
  FAQS,
  TECHNOLOGIES,
  TESTIMONIALS,
  TREATMENT_CATEGORIES,
  TREATMENTS,
  UPCOMING_SLOTS,
} from '@/data/clinicData';
import type { TreatmentCategory } from '@/data/clinicData';
import type { BookingPrefill } from '@/components/BookingModal';
import { BookingModal } from '@/components/BookingModal';
import { SmileComparison } from '@/components/SmileComparison';
import {
  ArrowRightIcon,
  BrandMark,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
} from '@/components/Icons';

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#team', label: 'Doctors' },
  { href: '#stories', label: 'Stories' },
  { href: '#visit', label: 'Visit' },
  { href: '#faq', label: 'FAQ' },
];

const DOCTOR_TONE_STYLES = {
  teal: {
    bg: '#E7F1F0',
    border: '#CBE0DE',
    text: '#105352',
    label: 'Cosmetic · Restorative',
  },
  slate: {
    bg: '#E9EEF2',
    border: '#CED8E1',
    text: '#1B3347',
    label: 'Implants · Prosthodontics',
  },
  stone: {
    bg: '#EFECE6',
    border: '#DDD6CA',
    text: '#3F3A32',
    label: 'Orthodontics · Family',
  },
} as const;

export function ClearlineStudio() {
  const [selectedCategory, setSelectedCategory] = useState<TreatmentCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<BookingPrefill | undefined>(undefined);

  // Inline quick-book form state
  const [inlineName, setInlineName] = useState('');
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineService, setInlineService] = useState('New Patient Exam & Cleaning');
  const [inlineError, setInlineError] = useState('');
  const [inlineRef, setInlineRef] = useState<string | null>(null);

  const filteredTreatments =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  const openBooking = (prefill?: BookingPrefill) => {
    setModalPrefill(prefill);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleInlineSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inlineName.trim().length < 2) {
      setInlineError('Please enter your name so our coordinator can address you properly.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(inlineEmail.trim())) {
      setInlineError('Please enter a valid email address.');
      return;
    }
    if (inlinePhone.replace(/\D/gu, '').length < 10) {
      setInlineError('Please enter a 10-digit phone number.');
      return;
    }
    setInlineError('');
    setInlineRef(`CLD-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[var(--color-ink)] transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-7 w-7 text-[var(--color-primary)]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[1.2rem] font-medium tracking-[-0.02em]">
                {AppConfig.name}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[var(--color-ink-muted)]">
                Back Bay, Boston
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+16175550194"
              className="text-sm font-medium text-[var(--color-ink-secondary)] tabular-nums transition-colors hover:text-[var(--color-ink)]"
            >
              {AppConfig.phone}
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition-all hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[var(--color-primary)] px-4 text-xs font-semibold text-white active:scale-[0.98]"
            >
              Book
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)]"
            >
              {mobileMenuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--color-border)] bg-white px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-ink)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+16175550194"
                className="mt-2 inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[var(--color-primary-ink)] tabular-nums"
              >
                <PhoneIcon className="h-4 w-4" />
                {AppConfig.phone}
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content">
        {/* Hero Band (Pearl Canvas #FAFBFC) */}
        <section id="top" className="relative bg-[var(--color-canvas)] pt-12 pb-20 lg:pt-16 lg:pb-24">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                Accepting new patients · 248 Newbury Street
              </p>

              <h1 className="font-display mt-6 text-[clamp(2.55rem,5vw,4.15rem)] leading-[1.04] font-normal tracking-[-0.03em] text-[var(--color-ink)]">
                Dentistry designed around calm, clarity, and lasting craft.
              </h1>

              <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.6] text-[var(--color-ink-secondary)]">
                Unhurried preventive care, minimal-prep porcelain veneers, clear aligners, and
                3D-guided implants in a sunlit Boston studio built to feel restorative from the
                moment you arrive.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-7 text-sm font-semibold text-white transition-all hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
                >
                  <span>Book Appointment</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <a
                  href="#treatments"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-white px-6 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]/40 active:scale-[0.98]"
                >
                  Explore treatments
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-ink-secondary)]">
                <div>
                  <div className="flex items-center gap-1 text-[var(--color-ink)]">
                    <StarIcon className="h-4 w-4 text-[#C2822A]" />
                    <span className="font-semibold tabular-nums">4.9</span>
                    <span className="text-[var(--color-ink-muted)]">/ 5.0</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">340+ local patient reviews</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-ink)] tabular-nums">Same-day</p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">Reserved emergency slots</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-ink)]">All major PPOs</p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">Electronic claim filing</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="relative overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-white"
                style={{ boxShadow: '0 18px 44px -18px rgba(18, 32, 46, 0.14)' }}
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/studio-hero.jpg"
                    alt="Sunlit reception lounge at Clearline Dental on Newbury Street in Boston featuring pale oak millwork and a honed travertine counter."
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>

                {/* Compact embedded scheduling strip */}
                <div className="border-t border-[var(--color-border)] bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink)]">
                      <CalendarIcon className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      Next open studio visits
                    </p>
                    <span className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                      Select to request
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {UPCOMING_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() =>
                          openBooking({
                            treatment: slot.label,
                            preferredTime: `${slot.day} · ${slot.time}`,
                          })
                        }
                        className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-2.5 text-left transition-all hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] active:scale-[0.98]"
                      >
                        <p className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                          {slot.day}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--color-ink)] tabular-nums">
                          {slot.time}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Categories Band (Pure White #FFFFFF) */}
        <section id="treatments" className="border-t border-[var(--color-border)] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[var(--color-primary-ink)]">
                  Treatments
                </p>
                <h2 className="font-display mt-2.5 text-[clamp(1.95rem,3.4vw,2.85rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
                  Comprehensive care, scoped transparently.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                  Filter by care area to review typical visit lengths, comfort protocols, and
                  straightforward fee guidance before booking.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter dental treatments by category"
                className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-tint)] p-1.5"
              >
                {TREATMENT_CATEGORIES.map((category) => {
                  const isActive = category === selectedCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[36px] rounded-xl px-3.5 text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-white text-[var(--color-ink)] shadow-sm'
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTreatments.map((item) => (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between rounded-[16px] border border-[var(--color-border)] bg-[var(--color-canvas)] p-6 transition-colors hover:border-[var(--color-border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary-ink)]">
                        {item.category}
                      </span>
                      <span className="text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-xs font-medium text-[var(--color-ink-secondary)]"
                        >
                          <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                    <span className="text-xs font-semibold text-[var(--color-ink)] tabular-nums">
                      {item.feeNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => openBooking({ treatment: item.name })}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-xs font-semibold text-[var(--color-primary-ink)] transition-colors hover:bg-[var(--color-primary-soft)]"
                    >
                      <span>Request visit</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Smile Philosophy & Interactive Comparison (Cool Mist #F1F5F7) */}
        <section id="philosophy" className="border-t border-[var(--color-border)] bg-[var(--color-surface-tint)] py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <SmileComparison
              onRequestConsult={(caseItem) =>
                openBooking({ treatment: caseItem.category })
              }
            />

            {/* Technology Strip */}
            <div className="mt-16 border-t border-[var(--color-border)] pt-14">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-medium text-[var(--color-primary-ink)]">
                    Diagnostics & Comfort
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-normal tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.85rem]">
                    Quieter instruments, sharper precision.
                  </h3>
                </div>
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-ink-secondary)]">
                  <ShieldIcon className="h-4 w-4 text-[var(--color-primary)]" />
                  Hospital-grade sterilization · Mercury-free studio
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TECHNOLOGIES.map((tech) => (
                  <div
                    key={tech.id}
                    className="rounded-[16px] border border-[var(--color-border)] bg-white p-5"
                  >
                    <p className="text-xs font-semibold text-[var(--color-primary-ink)]">
                      {tech.benefit}
                    </p>
                    <h4 className="mt-2 text-base font-semibold text-[var(--color-ink)]">
                      {tech.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {tech.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Clinician Profiles Band (Pure White #FFFFFF) */}
        <section id="team" className="border-t border-[var(--color-border)] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[var(--color-primary-ink)]">
                Our Clinicians
              </p>
              <h2 className="font-display mt-2.5 text-[clamp(1.95rem,3.4vw,2.85rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
                Unhurried care led by specialists who know your name.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                You see the same doctor throughout every phase of care — from digital planning to
                final seating.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DOCTORS.map((doc) => {
                const tone = DOCTOR_TONE_STYLES[doc.accentTone];
                return (
                  <article
                    key={doc.id}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-canvas)]"
                  >
                    <div>
                      {/* Architectural portrait plaque — ready to swap for client headshots */}
                      <div
                        className="flex aspect-[4/3] flex-col justify-between border-b p-6"
                        style={{
                          backgroundColor: tone.bg,
                          borderColor: tone.border,
                        }}
                      >
                        <div className="flex items-center justify-between text-xs font-medium" style={{ color: tone.text }}>
                          <span>{tone.label}</span>
                          <span className="tabular-nums">{doc.experience}</span>
                        </div>
                        <div className="flex items-end justify-between">
                          <span
                            className="font-display text-5xl leading-none font-normal tracking-[-0.04em]"
                            style={{ color: tone.text }}
                            aria-hidden="true"
                          >
                            {doc.initials}
                          </span>
                          <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink-secondary)]">
                            {doc.credentials}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                          {doc.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[var(--color-primary-ink)]">
                          {doc.role}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                          {doc.bio}
                        </p>

                        <dl className="mt-5 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-[var(--color-ink-muted)]">Training</dt>
                            <dd className="text-right font-medium text-[var(--color-ink)]">
                              {doc.education}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[var(--color-ink-muted)]">Languages</dt>
                            <dd className="text-right font-medium text-[var(--color-ink)]">
                              {doc.languages}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => openBooking({ doctor: doc.name })}
                        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-white px-4 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary-ink)] active:scale-[0.98]"
                      >
                        Request visit with {doc.name.split(' ').slice(-1)[0]}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Patient Testimonials Band (Cool Mist #F1F5F7) */}
        <section id="stories" className="border-t border-[var(--color-border)] bg-[var(--color-surface-tint)] py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[var(--color-primary-ink)]">
                  Patient Stories
                </p>
                <h2 className="font-display mt-2.5 text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
                  Quietly trusted across Back Bay.
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-xs font-medium text-[var(--color-ink-secondary)]">
                <span className="flex items-center gap-0.5 text-[#C2822A]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <StarIcon key={`star-${idx}`} className="h-3.5 w-3.5" />
                  ))}
                </span>
                <span className="font-semibold text-[var(--color-ink)] tabular-nums">4.9</span>
                <span>from 340+ Boston patients</span>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((story) => (
                <figure
                  key={story.id}
                  className="flex h-full flex-col justify-between rounded-[16px] border border-[var(--color-border)] bg-white p-6"
                >
                  <blockquote className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                    “{story.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[var(--color-border)] pt-4">
                    <p className="text-sm font-semibold text-[var(--color-ink)]">{story.patient}</p>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      {story.neighborhood} · {story.treatment}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Hours, Location & Interactive Inline Booking (Pure White #FFFFFF) */}
        <section id="visit" className="border-t border-[var(--color-border)] bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[var(--color-primary-ink)]">
                Visit the Studio
              </p>
              <h2 className="font-display mt-2.5 text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
                Two blocks from Copley Square.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                Third-floor sunlit suite above Newbury Street with elevator access and validated
                parking at the Prudential Center.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">{AppConfig.address}</p>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      Green Line: Copley & Hynes Convention Center
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <div>
                    <a
                      href="tel:+16175550194"
                      className="font-semibold text-[var(--color-ink)] tabular-nums hover:text-[var(--color-primary-ink)]"
                    >
                      {AppConfig.phone}
                    </a>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      Call before 10:00 AM for same-day urgent care
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-canvas)] p-5">
                <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                  <ClockIcon className="h-4 w-4 text-[var(--color-primary)]" />
                  Clinic Hours
                </h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {CLINIC_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-2 last:border-none last:pb-0"
                    >
                      <dt className="text-[var(--color-ink-secondary)]">{row.days}</dt>
                      <dd className="font-medium text-[var(--color-ink)] tabular-nums">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-canvas)] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-normal tracking-[-0.02em] text-[var(--color-ink)]">
                  Quick appointment request
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
                  Share your preferred service and our front desk follows up with open times.
                </p>

                {inlineRef ? (
                  <div className="mt-6 rounded-[14px] border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-ink)]">
                          Request logged · <span className="tabular-nums">{inlineRef}</span>
                        </p>
                        <p className="text-xs text-[var(--color-ink-secondary)]">
                          Interactive demo confirmation — no external message sent.
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-[var(--color-ink-secondary)]">
                      Thank you, <span className="font-semibold text-[var(--color-ink)]">{inlineName}</span>.
                      We noted your interest in <span className="font-semibold text-[var(--color-ink)]">{inlineService}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInlineRef(null);
                        setInlineName('');
                        setInlineEmail('');
                        setInlinePhone('');
                      }}
                      className="mt-5 inline-flex min-h-[40px] items-center rounded-full border border-[var(--color-border-strong)] bg-white px-5 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inline-name"
                          className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                        >
                          Full name
                        </label>
                        <input
                          id="inline-name"
                          type="text"
                          placeholder="Morgan Bennett"
                          value={inlineName}
                          onChange={(event) => setInlineName(event.target.value)}
                          className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inline-phone"
                          className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                        >
                          Phone number
                        </label>
                        <input
                          id="inline-phone"
                          type="tel"
                          placeholder="(617) 555-0182"
                          value={inlinePhone}
                          onChange={(event) => setInlinePhone(event.target.value)}
                          className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3.5 text-sm text-[var(--color-ink)] tabular-nums focus:border-[var(--color-primary)]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inline-email"
                          className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                        >
                          Email address
                        </label>
                        <input
                          id="inline-email"
                          type="email"
                          placeholder="morgan@example.com"
                          value={inlineEmail}
                          onChange={(event) => setInlineEmail(event.target.value)}
                          className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inline-service"
                          className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                        >
                          Service needed
                        </label>
                        <select
                          id="inline-service"
                          value={inlineService}
                          onChange={(event) => setInlineService(event.target.value)}
                          className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-primary)]"
                        >
                          <option value="New Patient Exam & Cleaning">New Patient Exam & Cleaning</option>
                          {TREATMENTS.map((item) => (
                            <option key={item.id} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {inlineError ? (
                      <p
                        role="alert"
                        className="rounded-[10px] border border-[var(--color-error)]/25 bg-[var(--color-error-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--color-error)]"
                      >
                        {inlineError}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-[var(--color-ink-muted)]">
                        Or call <span className="font-semibold text-[var(--color-ink)] tabular-nums">{AppConfig.phone}</span> for urgent needs.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--color-primary)] px-7 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
                      >
                        Send request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Band (Pearl Canvas #FAFBFC) */}
        <section id="faq" className="border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-20 lg:py-24">
          <div className="mx-auto max-w-[820px] px-5 sm:px-8">
            <div className="text-center">
              <p className="text-sm font-medium text-[var(--color-primary-ink)]">FAQ</p>
              <h2 className="font-display mt-2.5 text-[clamp(1.95rem,3.4vw,2.7rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
                Common questions before your first visit
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[var(--color-border)] rounded-[16px] border border-[var(--color-border)] bg-white">
              {FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--color-canvas)]"
                    >
                      <span className="text-[15px] font-semibold text-[var(--color-ink)]">
                        {item.question}
                      </span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--color-primary)]' : ''
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-6 pb-5 text-sm leading-relaxed text-[var(--color-ink-secondary)]"
                      >
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Deep Harbor Navy-Slate Footer (#0F1B26) */}
      <footer className="bg-[var(--color-surface-dark)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2.5">
                <BrandMark className="h-7 w-7 text-[#5AB8B4]" />
                <span className="font-display text-xl font-normal tracking-[-0.02em]">
                  {AppConfig.name}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B9C7D4]">
                Cosmetic, implant, and family dentistry studio located on Newbury Street in Boston,
                built around quiet precision and long-term patient trust.
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-full bg-[#1B7A78] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#22928F] active:scale-[0.98]"
              >
                Book Appointment
              </button>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-white">Studio</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B9C7D4]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B9C7D4]">
                <li>{AppConfig.address}</li>
                <li>
                  <a href="tel:+16175550194" className="tabular-nums hover:text-white">
                    {AppConfig.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${AppConfig.email}`} className="hover:text-white">
                    {AppConfig.email}
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#8FA2B4]">
                  Mon–Thu 8:00–6:30 · Fri 8:00–4:00 · Sat 9:00–2:00
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 pb-8 text-xs text-[#8FA2B4] sm:flex-row sm:items-center sm:pb-0">
            <p>© {new Date().getFullYear()} {AppConfig.name}. Fictional showcase brand.</p>
            <p className="text-[#C7D3DE]">
              Concept &amp; Build by Creative Realm Designs · Customizable Template
            </p>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefill={modalPrefill}
      />
    </div>
  );
}
