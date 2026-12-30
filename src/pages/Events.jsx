import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SITE, getSavedCmsContent } from '../data/siteConfig';

const COMPLETED_EVENT_POSTERS = [
  {
    src: 'https://media.licdn.com/dms/image/v2/D5622AQELSWa_ScVKKA/feedshare-shrink_800/B56Z7E2I7bKYAc-/0/1781418987480?e=1800489600&v=beta&t=DzHlH27vQ7-EZOoZi92P-wdP3M5E5PfLz6ndyoB1gEI',
    alt: 'KM UniTech Completed Event 1',
  },
  {
    src: 'https://media.licdn.com/dms/image/v2/D5622AQFjMHKApWaoUA/feedshare-shrink_800/B56Z7E2I80KYAg-/0/1781418987598?e=1800489600&v=beta&t=oM1w5lngzWw3TaTC03Rcv0DvNSIPZbLG2ME1R1YFqkE',
    alt: 'KM UniTech Completed Event 2',
  },
  {
    src: 'https://media.licdn.com/dms/image/v2/D5622AQFT6lMSez44uw/feedshare-shrink_800/B56Z7E2I56GQAc-/0/1781418987381?e=1800489600&v=beta&t=Ie0MgZXNHQ6C0G66hHdbEaUhj1jvwAFTRj6Ghpnoqq0',
    alt: 'KM UniTech Completed Event 3',
  },
  {
    src: 'https://media.licdn.com/dms/image/v2/D5622AQGqjt6xbkpjKA/feedshare-shrink_800/B56Z7E2I5hHUAc-/0/1781418987363?e=1800489600&v=beta&t=oMraQJVfWQKp8bwX3fkVaJE9_LZ6PiJ68O6XIZJ9Mks',
    alt: 'KM UniTech Completed Event 4',
  },
];

export default function Events() {
  const cms = getSavedCmsContent();
  const upcomingEvents = cms?.upcomingEvents || [];
  const completedEvents = cms?.completedEvents || COMPLETED_EVENT_POSTERS;

  useEffect(() => {
    document.title = `Events — ${SITE.name}`;
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] bg-eng-grid py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[12px] text-[#64748B]">
            <Link to="/" className="hover:text-[#0A1628]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#0A1628]">Events</span>
          </nav>
          <h1 className="text-[36px] font-bold tracking-[-0.03em] text-[#0A1628] sm:text-[48px]">
            Events &amp; Workshops
          </h1>
          <p className="mt-4 max-w-[640px] text-[16.5px] leading-[1.65] text-[#475569]">
            Explore our upcoming sessions and past community workshops, hackathons, and technical events.
          </p>
        </div>
      </section>

      {/* Upcoming Events (Empty) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="01"
            eyebrow="Schedule"
            title="Upcoming Events"
            description="Stay tuned for our next workshops, meetups, and community sessions."
          />

          {upcomingEvents.length === 0 ? (
            <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF4EE] text-[#176B4D]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[16px] font-semibold text-[#0A1628]">
                No upcoming events right now
              </p>
              <p className="mt-1.5 max-w-[420px] text-[14px] text-[#64748B]">
                New events and workshops will be announced here soon.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {upcomingEvents.map((poster, idx) => (
                <div
                  key={poster.src || idx}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-sm"
                >
                  <img
                    src={poster.src}
                    alt={poster.alt || `Upcoming Event ${idx + 1}`}
                    className="h-auto w-full rounded-lg object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Completed Events */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="02"
            eyebrow="Archive"
            title="Completed Events"
            description="Highlights and posters from our recently completed events."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {completedEvents.map((poster, idx) => (
              <div
                key={poster.src || idx}
                className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-sm"
              >
                <img
                  src={poster.src}
                  alt={poster.alt || `Completed Event ${idx + 1}`}
                  className="h-auto w-full rounded-lg object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
