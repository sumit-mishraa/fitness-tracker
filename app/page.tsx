'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header / Navbar */}
      <header className="border-b border-gray-800">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <span className="text-2xl font-bold tracking-tight">
            Fit<span className="text-emerald-400">Track</span>
          </span>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Workouts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Diet
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Progress
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Track Your Fitness Journey
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Log workouts, plan your diet, and watch your progress unfold — all
          in one simple dashboard.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-24 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Workouts Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors">
            <div className="text-4xl mb-4">🏋️</div>
            <h2 className="text-xl font-semibold mb-2">Workouts</h2>
            <p className="text-gray-400 text-sm">
              Plan and log your training sessions, track sets, reps, and
              personal records over time.
            </p>
          </div>

          {/* Diet Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors">
            <div className="text-4xl mb-4">🥗</div>
            <h2 className="text-xl font-semibold mb-2">Diet</h2>
            <p className="text-gray-400 text-sm">
              Keep tabs on your meals, calories, and macros to stay aligned
              with your nutrition goals.
            </p>
          </div>

          {/* Progress Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors">
            <div className="text-4xl mb-4">📈</div>
            <h2 className="text-xl font-semibold mb-2">Progress</h2>
            <p className="text-gray-400 text-sm">
              Visualize your improvements with charts and stats that show
              exactly how far you've come.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FitTrack. Built for your fitness journey.
        </div>
      </footer>
    </div>
  );
}