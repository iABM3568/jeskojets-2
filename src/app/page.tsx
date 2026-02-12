import HeroSection from '@/components/HeroSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />

      {/* Additional content for scroll demonstration */}
      <section className="min-h-screen bg-[var(--background)] flex items-center justify-center transition-colors duration-500">
        <div className="text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[var(--foreground)]">
            Scroll to see the magic
          </h2>
          <p className="text-xl text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Watch as the hands come together, creating a connection that symbolizes
            our collaborative approach to building digital experiences.
          </p>
        </div>
      </section>

      <section className="min-h-screen bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background)] flex items-center justify-center transition-colors duration-500">
        <div className="text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
            Premium Digital Solutions
          </h2>
          <p className="text-xl text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Crafting luxury experiences that elevate your brand and engage your audience.
          </p>
        </div>
      </section>
    </main>
  );
}
