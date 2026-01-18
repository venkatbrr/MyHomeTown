export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Connect with People from Your <span className="text-orange-600">Hometown</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Find friends, share memories, and stay connected with your roots.
          Join thousands of Indians reconnecting with their hometown communities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors shadow-lg">
            Get Started
          </button>
          <button className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg font-medium hover:bg-orange-50 transition-colors">
            Learn More
          </button>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-orange-600">500+</div>
            <div className="text-sm text-gray-600">Cities</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">10K+</div>
            <div className="text-sm text-gray-600">Members</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">200+</div>
            <div className="text-sm text-gray-600">Events</div>
          </div>
        </div>
      </div>
    </section>
  );
}
