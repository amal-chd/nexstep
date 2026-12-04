import LeadershipGrid from '@/components/LeadershipGrid';

export const metadata = {
  title: 'Our Leadership | NexStep Europe',
  description: 'Meet the NexStep Europe leadership team.',
};

export default function LeadershipPage() {
  return (
    <main>
      <header className="page-hero">
        <div className="container">
          <h1>Our Leadership</h1>
        </div>
      </header>

      <section className="section page-section-tint">
        <div className="container">
          <LeadershipGrid />
        </div>
      </section>
    </main>
  );
}
