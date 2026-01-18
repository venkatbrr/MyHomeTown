'use client';

import { sampleEvents } from '@/data/sample-data';
import { Event } from '@/types';

function EventCard({ event }: { event: Event }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 flex items-center justify-center">
        <span className="text-6xl">🎉</span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
          <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-medium whitespace-nowrap">
            {event.hometown.city}
          </span>
        </div>
        <p className="text-gray-600 mb-4">{event.description}</p>
        <div className="space-y-2 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{new Date(event.date).toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>👤</span>
            <span>Organized by {event.organizer.name}</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-600">
            {event.attendees.length} attending
          </span>
          <button className="bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
            Attend
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <section id="events" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
          <button className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
            Create Event
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Host Your Own Event</h3>
          <p className="text-gray-600 mb-6">
            Bring your hometown community together! Whether it's a casual meetup,
            cultural celebration, or professional networking - create an event and
            connect with people who share your roots.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl mb-2">🍽️</div>
              <div className="font-medium text-gray-900">Food Festivals</div>
              <div className="text-sm text-gray-500">Share hometown flavors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🎭</div>
              <div className="font-medium text-gray-900">Cultural Events</div>
              <div className="text-sm text-gray-500">Celebrate traditions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🤝</div>
              <div className="font-medium text-gray-900">Meetups</div>
              <div className="text-sm text-gray-500">Network and connect</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
