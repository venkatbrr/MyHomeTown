export interface User {
  id: string;
  name: string;
  email: string;
  hometown: Hometown;
  currentCity?: string;
  bio?: string;
  avatar?: string;
  joinedDate: Date;
}

export interface Hometown {
  city: string;
  state: string;
  district?: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  images?: string[];
  createdAt: Date;
  likes: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  hometown: Hometown;
  date: Date;
  location: string;
  organizer: User;
  attendees: User[];
  imageUrl?: string;
}

export interface IndianCity {
  city: string;
  state: string;
  district?: string;
}
