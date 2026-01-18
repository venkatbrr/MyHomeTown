import { User, Post, Event } from '@/types';

export const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    hometown: { city: 'Jaipur', state: 'Rajasthan' },
    currentCity: 'Bengaluru',
    bio: 'Software Engineer | Rajasthani at heart',
    joinedDate: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Priya Reddy',
    email: 'priya@example.com',
    hometown: { city: 'Hyderabad', state: 'Telangana' },
    currentCity: 'Mumbai',
    bio: 'Product Manager | Missing Hyderabadi biryani',
    joinedDate: new Date('2024-02-20'),
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit@example.com',
    hometown: { city: 'Ahmedabad', state: 'Gujarat' },
    currentCity: 'Pune',
    bio: 'Entrepreneur | Proud Amdavadi',
    joinedDate: new Date('2024-03-10'),
  },
  {
    id: '4',
    name: 'Sneha Iyer',
    email: 'sneha@example.com',
    hometown: { city: 'Chennai', state: 'Tamil Nadu' },
    currentCity: 'Delhi',
    bio: 'Designer | Chennai girl in Delhi',
    joinedDate: new Date('2024-04-05'),
  },
];

export const samplePosts: Post[] = [
  {
    id: '1',
    author: sampleUsers[0],
    content: 'Missing the beautiful sunset at Nahargarh Fort! Any fellow Jaipurites in Bangalore? Let\'s plan a meetup!',
    createdAt: new Date('2024-05-18'),
    likes: 24,
    comments: [
      {
        id: 'c1',
        author: sampleUsers[1],
        content: 'I visited Jaipur last month! Such a beautiful city.',
        createdAt: new Date('2024-05-18'),
      },
    ],
  },
  {
    id: '2',
    author: sampleUsers[1],
    content: 'Looking for the best Hyderabadi biryani in Mumbai. Any recommendations from fellow Hyderabadis?',
    createdAt: new Date('2024-05-17'),
    likes: 42,
    comments: [],
  },
  {
    id: '3',
    author: sampleUsers[2],
    content: 'Celebrating Uttarayan here in Pune, but nothing beats kite flying in Ahmedabad! Missing home.',
    createdAt: new Date('2024-05-16'),
    likes: 31,
    comments: [],
  },
];

export const sampleEvents: Event[] = [
  {
    id: '1',
    title: 'Jaipur Meet & Greet - Bangalore',
    description: 'Calling all Jaipurites in Bangalore! Let\'s meet, share stories, and enjoy some authentic Rajasthani snacks.',
    hometown: { city: 'Jaipur', state: 'Rajasthan' },
    date: new Date('2026-02-15'),
    location: 'MG Road, Bengaluru',
    organizer: sampleUsers[0],
    attendees: [sampleUsers[0]],
  },
  {
    id: '2',
    title: 'Hyderabadi Food Festival',
    description: 'Join us for a taste of home! Authentic Hyderabadi cuisine and cultural performances.',
    hometown: { city: 'Hyderabad', state: 'Telangana' },
    date: new Date('2026-02-22'),
    location: 'Bandra, Mumbai',
    organizer: sampleUsers[1],
    attendees: [sampleUsers[1]],
  },
  {
    id: '3',
    title: 'Gujarati Garba Night',
    description: 'Experience the joy of Garba with fellow Gujaratis in Pune!',
    hometown: { city: 'Ahmedabad', state: 'Gujarat' },
    date: new Date('2026-03-01'),
    location: 'Koregaon Park, Pune',
    organizer: sampleUsers[2],
    attendees: [sampleUsers[2]],
  },
];
