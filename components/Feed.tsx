'use client';

import { samplePosts } from '@/data/sample-data';
import { Post } from '@/types';

function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
          {post.author.name[0]}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
              <p className="text-sm text-gray-500">
                {post.author.hometown.city}, {post.author.hometown.state} • {post.author.currentCity}
              </p>
            </div>
            <span className="text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleDateString('en-IN')}
            </span>
          </div>
          <p className="text-gray-700 mb-4">{post.content}</p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <button className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <span>❤️</span>
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <span>💬</span>
              <span>{post.comments.length}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <span>↗️</span>
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Feed() {
  return (
    <section id="feed" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Community Feed</h2>

        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <textarea
            placeholder="Share something with your hometown community..."
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows={3}
          />
          <div className="flex justify-between items-center mt-3">
            <div className="flex gap-2">
              <button className="text-gray-500 hover:text-orange-600 transition-colors">📷</button>
              <button className="text-gray-500 hover:text-orange-600 transition-colors">😊</button>
              <button className="text-gray-500 hover:text-orange-600 transition-colors">📍</button>
            </div>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
              Post
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {samplePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
