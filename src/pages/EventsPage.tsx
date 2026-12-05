import React, { useMemo, useState } from 'react';
import { CalendarOff, CheckCircle2, Info, Lock } from 'lucide-react';
import {
  type CommunityEvent,
  type EventCategory,
  PAST_EVENTS,
  UPCOMING_EVENTS,
} from '../data/events';
import { EventBanner } from '../components/events/EventBanner';
import { EventRegistrationModal } from '../components/events/EventRegistrationModal';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  ScrollReveal,
  SectionHeading,
} from '../components/ui';

type FilterCategory = 'All' | EventCategory;

const FILTER_TABS: FilterCategory[] = ['All', 'Webinar', 'Workshop', 'CTF'];

function isDeadlinePassed(deadlineIso: string): boolean {
  const deadlineTime = new Date(deadlineIso).getTime();
  return Number.isFinite(deadlineTime) && Date.now() > deadlineTime;
}

export const EventsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [activeModalEvent, setActiveModalEvent] = useState<CommunityEvent | null>(null);
  const [registeredIds, setRegisteredIds] = useState<Record<string, boolean>>({});

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return UPCOMING_EVENTS;
    return UPCOMING_EVENTS.filter((event) => event.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    return {
      All: UPCOMING_EVENTS.length,
      Webinar: UPCOMING_EVENTS.filter((e) => e.category === 'Webinar').length,
      Workshop: UPCOMING_EVENTS.filter((e) => e.category === 'Workshop').length,
      CTF: UPCOMING_EVENTS.filter((e) => e.category === 'CTF').length,
    };
  }, []);

  const handleRegistered = (eventId: string) => {
    setRegisteredIds((prev) => ({ ...prev, [eventId]: true }));
  };

  return (
    <div className="flex flex-col">
      {/* Section A: Upcoming Events */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              eyebrow="Upcoming Events"
              title="Webinars, workshops, and student CTFs"
              description="Register for upcoming ShieldSpark sessions. Registration closes automatically once each event's deadline passes."
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start lg:self-auto">
              {/* Category Filter Tabs */}
              <div
                role="group"
                aria-label="Filter upcoming events by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D0D10] border border-white/10"
              >
                {FILTER_TABS.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] ${
                        isActive
                          ? 'bg-gradient-to-r from-[#E55615] via-[#F26522] to-[#FF8547] text-black font-semibold'
                          : 'text-zinc-300 hover:text-[#FF8A4C] hover:bg-[#F26522]/10'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`ml-1.5 font-mono tabular-nums text-xs ${
                          isActive ? 'text-black/80' : 'text-zinc-400'
                        }`}
                      >
                        ({categoryCounts[category]})
                      </span>
                    </button>
                  );
                })}
              </div>

              <Button to="/admin" variant="ghost" size="sm">
                Admin View
              </Button>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <Card padding="lg" className="text-center py-12">
              <p className="text-base text-zinc-300">
                No upcoming {selectedCategory} events are scheduled right now.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredEvents.map((event, index) => {
                const closed = isDeadlinePassed(event.registrationDeadline);
                const alreadyRegistered = Boolean(registeredIds[event.id]);

                return (
                  <ScrollReveal key={event.id} delay={index * 0.06}>
                    <Card
                      interactive={!closed}
                      padding="none"
                      className="h-full flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        <EventBanner event={event} />

                        <div className="p-5 sm:p-6 flex flex-col gap-4">
                          <CardHeader>
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                          </CardHeader>

                          <CardContent className="mt-0 flex flex-col gap-4">
                            <CardDescription className="text-zinc-300">
                              {event.description}
                            </CardDescription>

                            {/* Structured Event Metadata */}
                            <dl className="pt-3 border-t border-white/10 flex flex-col gap-2.5 text-xs sm:text-sm">
                              <div className="flex flex-col gap-0.5">
                                <dt className="text-xs font-medium text-zinc-400">Date &amp; Time</dt>
                                <dd className="text-zinc-200 font-mono text-xs sm:text-[13px] tabular-nums">
                                  {event.dateTime}
                                </dd>
                              </div>

                              {event.speaker && (
                                <div className="flex flex-col gap-0.5">
                                  <dt className="text-xs font-medium text-zinc-400">Speaker</dt>
                                  <dd className="text-zinc-200">
                                    {event.speaker.name}{' '}
                                    <span className="text-zinc-400">· {event.speaker.role}</span>
                                  </dd>
                                </div>
                              )}

                              <div className="flex flex-col gap-0.5">
                                <dt className="text-xs font-medium text-zinc-400">Platform</dt>
                                <dd className="text-zinc-200">{event.platform}</dd>
                              </div>

                              <div className="flex flex-col gap-0.5">
                                <dt className="text-xs font-medium text-zinc-400">
                                  Registration Deadline
                                </dt>
                                <dd
                                  className={`font-mono text-xs sm:text-[13px] tabular-nums ${
                                    closed ? 'text-rose-300' : 'text-[#FF8A4C]'
                                  }`}
                                >
                                  {event.registrationDeadlineLabel}
                                </dd>
                              </div>
                            </dl>

                            {event.category === 'CTF' && (
                              <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-xs text-zinc-200 leading-relaxed">
                                <Info
                                  className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>
                                  CTF competitions happen on external platforms while registration
                                  is handled here.
                                </span>
                              </div>
                            )}
                          </CardContent>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <CardFooter className="mt-0 pt-4">
                          {closed ? (
                            <div className="w-full flex items-center justify-between gap-3">
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300">
                                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                                Registration closed
                              </span>
                              <Button variant="secondary" size="sm" disabled>
                                Registration closed
                              </Button>
                            </div>
                          ) : alreadyRegistered ? (
                            <div className="w-full flex items-center justify-between gap-3">
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                Registered
                              </span>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setActiveModalEvent(event)}
                              >
                                Register Another
                              </Button>
                            </div>
                          ) : (
                            <div className="w-full flex items-center justify-between gap-3">
                              <span className="text-xs text-[#F26522] font-medium">
                                Open for registration
                              </span>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setActiveModalEvent(event)}
                              >
                                Register
                              </Button>
                            </div>
                          )}
                        </CardFooter>
                      </div>
                    </Card>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {/* Section B: Past Events */}
      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Archive"
              title="Past Events"
              description="Completed ShieldSpark webinars, workshops, and student competitions."
            />
          </ScrollReveal>

          {PAST_EVENTS.length === 0 ? (
            <ScrollReveal>
              <Card padding="lg" className="py-14 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522]">
                  <CalendarOff className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg text-zinc-300 max-w-lg leading-relaxed">
                  No past events yet. Our previous events will be showcased here once we start
                  organizing them.
                </p>
              </Card>
            </ScrollReveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PAST_EVENTS.map((event) => (
                <Card key={event.id} padding="md">
                  <CardHeader>
                    <span className="text-xs font-medium text-[#F26522]">
                      {event.category} · {event.date}
                    </span>
                    <CardTitle>{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{event.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>

      <EventRegistrationModal
        event={activeModalEvent}
        onClose={() => setActiveModalEvent(null)}
        onRegistered={handleRegistered}
      />
    </div>
  );
};
