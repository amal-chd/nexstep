import Image from 'next/image';
import { leadership } from '@/lib/leadership';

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
          <div className="leadership-grid">
            {leadership.map(({ name, role, detail, portrait, portraitPosition }) => (
              <article key={name} className="page-card leadership-card">
                <div className="leadership-portrait">
                  <Image
                    src={portrait}
                    alt=""
                    fill
                    sizes="(max-width: 600px) min(100vw, 360px), (max-width: 1040px) 50vw, (max-width: 1210px) 25vw, 275px"
                    style={{ objectPosition: portraitPosition }}
                  />
                </div>
                <div className="leadership-details">
                  <h2>{name}</h2>
                  <p>{role}</p>
                  {detail && <p className="leadership-detail">{detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
