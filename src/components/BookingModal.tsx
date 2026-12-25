'use client';

import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { DOCTORS, TREATMENTS } from '@/data/clinicData';
import { CalendarIcon, CheckIcon, CloseIcon } from '@/components/Icons';

export type BookingPrefill = {
  treatment?: string;
  doctor?: string;
  preferredTime?: string;
};

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  prefill?: BookingPrefill;
};

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
};

const TIME_WINDOWS = ['Morning (8:00–11:30 AM)', 'Midday (11:30 AM–2:30 PM)', 'Afternoon (2:30–6:00 PM)'];

export function BookingModal({ isOpen, onClose, prefill }: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(prefill?.treatment ?? TREATMENTS[0]?.name ?? 'Preventive Care');
  const [doctor, setDoctor] = useState(prefill?.doctor ?? 'First available clinician');
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeWindow, setTimeWindow] = useState(prefill?.preferredTime ?? TIME_WINDOWS[0] ?? '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTreatment(prefill?.treatment ?? TREATMENTS[3]?.name ?? 'Preventive Care');
      setDoctor(prefill?.doctor ?? 'First available clinician');
      if (prefill?.preferredTime) {
        setTimeWindow(prefill.preferredTime);
      }
      setErrors({});
      setConfirmationCode(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/gu, '').length < 10) {
      nextErrors.phone = 'Please enter a 10-digit phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `CLD-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmationCode(code);
  };

  const handleResetAndClose = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
    setErrors({});
    setConfirmationCode(null);
    onClose();
  };

  return (
    <div
      className="animate-cld-fade fixed inset-0 z-50 flex items-center justify-center bg-[#0f1b26]/55 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleResetAndClose();
        }
      }}
    >
      <div
        className="animate-cld-modal relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[16px] border border-[var(--color-border)] bg-white p-6 sm:p-8"
        style={{ boxShadow: '0 28px 70px -20px rgba(15, 27, 38, 0.34)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[var(--color-primary-ink)]">
              Back Bay Studio · Request an appointment
            </p>
            <h2
              id="booking-modal-title"
              className="font-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.75rem]"
            >
              {confirmationCode ? 'Visit request received' : 'Book your visit'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-ink)] active:scale-[0.96]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {confirmationCode ? (
          <div className="mt-6 rounded-[14px] border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                <CheckIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Reference <span className="tabular-nums">{confirmationCode}</span>
                </p>
                <p className="text-xs text-[var(--color-ink-secondary)]">
                  Demo preview confirmation · No data was transmitted
                </p>
              </div>
            </div>

            <dl className="mt-5 grid gap-3 border-t border-[var(--color-primary)]/15 pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[var(--color-ink-muted)]">Patient</dt>
                <dd className="font-medium text-[var(--color-ink)]">{fullName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--color-ink-muted)]">Treatment</dt>
                <dd className="font-medium text-[var(--color-ink)]">{treatment}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--color-ink-muted)]">Clinician</dt>
                <dd className="font-medium text-[var(--color-ink)]">{doctor}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--color-ink-muted)]">Preferred time</dt>
                <dd className="font-medium text-[var(--color-ink)]">
                  {preferredDate ? `${preferredDate} · ` : ''}
                  {timeWindow}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              In a live deployment, our Newbury Street care coordinator confirms exact availability
              within two business hours at <span className="font-medium text-[var(--color-ink)]">{email}</span>.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
              >
                Return to Clearline Dental
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="inline-flex w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface-tint)] p-1">
              {(['new', 'returning'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPatientType(type)}
                  className={`flex-1 rounded-full py-2 text-xs font-semibold transition-all ${
                    patientType === type
                      ? 'bg-white text-[var(--color-ink)] shadow-sm'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {type === 'new' ? 'New Patient' : 'Returning Patient'}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-treatment"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Treatment focus
                </label>
                <select
                  id="modal-treatment"
                  value={treatment}
                  onChange={(event) => setTreatment(event.target.value)}
                  className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] transition-colors focus:border-[var(--color-primary)]"
                >
                  {TREATMENTS.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                  <option value="Comprehensive New Patient Exam">Comprehensive New Patient Exam</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-doctor"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Preferred clinician
                </label>
                <select
                  id="modal-doctor"
                  value={doctor}
                  onChange={(event) => setDoctor(event.target.value)}
                  className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] transition-colors focus:border-[var(--color-primary)]"
                >
                  <option value="First available clinician">First available clinician</option>
                  {DOCTORS.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-date"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Preferred date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  value={preferredDate}
                  onChange={(event) => setPreferredDate(event.target.value)}
                  className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] tabular-nums transition-colors focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-window"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Time window
                </label>
                <select
                  id="modal-window"
                  value={timeWindow}
                  onChange={(event) => setTimeWindow(event.target.value)}
                  className="h-11 w-full rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] transition-colors focus:border-[var(--color-primary)]"
                >
                  {TIME_WINDOWS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-name"
                className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
              >
                Full name <span className="text-[var(--color-primary)]">*</span>
              </label>
              <input
                id="modal-name"
                type="text"
                autoComplete="name"
                placeholder="Jordan Ellis"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.fullName)}
                className={`h-11 w-full rounded-[10px] border bg-white px-3.5 text-sm text-[var(--color-ink)] transition-colors ${
                  errors.fullName
                    ? 'border-[var(--color-error)]'
                    : 'border-[var(--color-border)] focus:border-[var(--color-primary)]'
                }`}
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs font-medium text-[var(--color-error)]">{errors.fullName}</p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-email"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Email <span className="text-[var(--color-primary)]">*</span>
                </label>
                <input
                  id="modal-email"
                  type="email"
                  autoComplete="email"
                  placeholder="jordan@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className={`h-11 w-full rounded-[10px] border bg-white px-3.5 text-sm text-[var(--color-ink)] transition-colors ${
                    errors.email
                      ? 'border-[var(--color-error)]'
                      : 'border-[var(--color-border)] focus:border-[var(--color-primary)]'
                  }`}
                />
                {errors.email ? (
                  <p className="mt-1 text-xs font-medium text-[var(--color-error)]">{errors.email}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
                >
                  Phone <span className="text-[var(--color-primary)]">*</span>
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(617) 555-0148"
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  className={`h-11 w-full rounded-[10px] border bg-white px-3.5 text-sm text-[var(--color-ink)] tabular-nums transition-colors ${
                    errors.phone
                      ? 'border-[var(--color-error)]'
                      : 'border-[var(--color-border)] focus:border-[var(--color-primary)]'
                  }`}
                />
                {errors.phone ? (
                  <p className="mt-1 text-xs font-medium text-[var(--color-error)]">{errors.phone}</p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-notes"
                className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]"
              >
                Comfort notes or questions (optional)
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                placeholder="Share any sensitivity, insurance provider, or scheduling preference."
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="w-full resize-none rounded-[10px] border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] transition-colors focus:border-[var(--color-primary)]"
              />
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
                No payment required to request a time.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
              >
                Request Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
