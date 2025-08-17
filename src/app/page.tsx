import RotatingGlobe from "@/components/RotatingGlobe";
import CityGreetings from "@/components/CityGreetings";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative z-30 container mx-auto px-4 pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-blue-600 text-transparent bg-clip-text">
            Master Any Language with Science
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Using the proven Leitner System, learn languages faster and remember longer.
            Join thousands of learners worldwide on their language journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/onboarding"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-sm"
            >
              Start Learning Now
            </Link>
            <Link
              href="/learn"
              className="px-8 py-4 bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-sm"
            >
              Explore Languages
            </Link>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 z-10">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent z-20"></div>
        
        {/* Globe */}
        <div className="absolute inset-0 z-10 opacity-80">
          <RotatingGlobe />
        </div>
        
        {/* Dot Grid - More subtle and modern */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-20"
          aria-hidden="true"
        >
          <div className="w-full h-full grid grid-cols-[repeat(auto-fill,minmax(30px,1fr))] gap-4">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-center"
              >
                <span className="block w-1 h-1 rounded-full bg-emerald-600" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* City Greetings - Integrated more subtly */}
      <div className="relative z-20">
        <CityGreetings />
      </div>

      {/* Stats Section */}
      <div className="relative z-30 container mx-auto px-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-emerald-600">50+</div>
            <div className="text-gray-600">Languages</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-emerald-600">10k+</div>
            <div className="text-gray-600">Active Learners</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-emerald-600">95%</div>
            <div className="text-gray-600">Retention Rate</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-emerald-600">24/7</div>
            <div className="text-gray-600">Learning Access</div>
          </div>
        </div>
      </div>

      {/* How it Works Section */}
      <div className="relative z-30 bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            How the <span className="text-emerald-600">Leitner System</span> Works
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Our scientifically-proven spaced repetition system helps you learn and retain information more effectively
          </p>
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 h-full shadow-sm border border-gray-100">
                <div className="absolute -top-4 -left-4 h-8 w-8 bg-emerald-600 rounded-full flex items-center justify-center text-lg font-bold text-white">1</div>
                <h3 className="text-xl font-semibold mb-3 mt-2 text-gray-900">Start Learning</h3>
                <p className="text-gray-600">
                  Begin with new vocabulary cards in Box 1, reviewing them daily
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 h-full shadow-sm border border-gray-100">
                <div className="absolute -top-4 -left-4 h-8 w-8 bg-emerald-600 rounded-full flex items-center justify-center text-lg font-bold text-white">2</div>
                <h3 className="text-xl font-semibold mb-3 mt-2 text-gray-900">Answer Correctly</h3>
                <p className="text-gray-600">
                  Cards you know well move to the next box with longer review intervals
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 h-full shadow-sm border border-gray-100">
                <div className="absolute -top-4 -left-4 h-8 w-8 bg-emerald-600 rounded-full flex items-center justify-center text-lg font-bold text-white">3</div>
                <h3 className="text-xl font-semibold mb-3 mt-2 text-gray-900">Review Schedule</h3>
                <p className="text-gray-600">
                  Higher boxes are reviewed less frequently as you master the content
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 h-full shadow-sm border border-gray-100">
                <div className="absolute -top-4 -left-4 h-8 w-8 bg-emerald-600 rounded-full flex items-center justify-center text-lg font-bold text-white">4</div>
                <h3 className="text-xl font-semibold mb-3 mt-2 text-gray-900">Master Content</h3>
                <p className="text-gray-600">
                  Words in the highest box are mastered and reviewed monthly
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-30 bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-emerald-600">LeitnerLang</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-6 transform transition-all hover:scale-105 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-emerald-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Scientific Method</h3>
              <p className="text-gray-600">
                Based on the proven Leitner System, our spaced repetition algorithm optimizes your learning schedule for maximum retention.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-6 transform transition-all hover:scale-105 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-emerald-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Efficient Learning</h3>
              <p className="text-gray-600">
                Learn up to 3x faster with our intelligent system that adapts to your progress and focuses on what you need to review.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-6 transform transition-all hover:scale-105 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-emerald-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Global Community</h3>
              <p className="text-gray-600">
                Join learners from around the world, share your progress, and practice with native speakers in our community.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Languages Showcase */}
      <div className="relative z-30 bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Available <span className="text-emerald-600">Languages</span>
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Choose from a wide variety of languages and start your learning journey today
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {[
              { name: "English", flag: "🇬🇧", level: "A1 to C2" },
              { name: "Spanish", flag: "🇪🇸", level: "A1 to C2" },
              { name: "French", flag: "🇫🇷", level: "A1 to C2" },
              { name: "German", flag: "🇩🇪", level: "A1 to C2" },
              { name: "Italian", flag: "🇮🇹", level: "A1 to C2" },
              { name: "Portuguese", flag: "🇵🇹", level: "A1 to C2" },
              { name: "Russian", flag: "🇷🇺", level: "A1 to C2" },
              { name: "Chinese", flag: "🇨🇳", level: "A1 to C2" },
              { name: "Japanese", flag: "🇯🇵", level: "A1 to C2" },
              { name: "Korean", flag: "🇰🇷", level: "A1 to C2" },
              { name: "Arabic", flag: "🇸🇦", level: "A1 to C2" },
              { name: "Hindi", flag: "🇮🇳", level: "A1 to C2" }
            ].map((lang, i) => (
              <div 
                key={lang.name}
                className="bg-white rounded-xl p-4 transform transition-all hover:scale-105 cursor-pointer shadow-sm border border-gray-100"
              >
                <div className="text-4xl mb-2">{lang.flag}</div>
                <h3 className="text-lg font-semibold mb-1 text-gray-900">{lang.name}</h3>
                <p className="text-sm text-gray-600">{lang.level}</p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Link
              href="/onboarding"
              className="inline-flex items-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-sm"
            >
              Start Learning Now
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}