import Image from 'next/image';
import { leadership } from '@/lib/leadership';

export default function LeadershipGrid({ nameHeading: NameHeading = 'h2' }) {
  return (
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
            <NameHeading>{name}</NameHeading>
            <p>{role}</p>
            {detail && <p className="leadership-detail">{detail}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
