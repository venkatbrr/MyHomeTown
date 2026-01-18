'use client';

import { useState } from 'react';
import { sampleUsers } from '@/data/sample-data';
import { indianCities, getStatesByAlphabet } from '@/data/indian-cities';
import { User } from '@/types';

function UserCard({ user }: { user: User }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-xl">
          {user.name[0]}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{user.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{user.bio}</p>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
              🏠 {user.hometown.city}, {user.hometown.state}
            </span>
            {user.currentCity && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                📍 {user.currentCity}
              </span>
            )}
          </div>
          <button className="text-sm text-orange-600 hover:text-orange-700 font-medium">
            Connect →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Directory() {
  const [selectedState, setSelectedState] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const states = getStatesByAlphabet();

  const filteredUsers = sampleUsers.filter((user) => {
    const matchesState = !selectedState || user.hometown.state === selectedState;
    const matchesSearch = !searchQuery ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.hometown.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <section id="directory" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Find Your Hometown Connections</h2>

        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="">All States</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
          ) : (
            <div className="col-span-2 text-center py-12 text-gray-500">
              No users found. Try adjusting your filters.
            </div>
          )}
        </div>

        <div className="mt-12 bg-orange-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Can't find anyone from your hometown?
          </h3>
          <p className="text-gray-600 mb-6">
            Be the first to represent your hometown! Invite your friends and build your community.
          </p>
          <button className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
            Invite Friends
          </button>
        </div>
      </div>
    </section>
  );
}
