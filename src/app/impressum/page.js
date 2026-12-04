import { phoneHref, phoneNumber } from '@/lib/contact';
import styles from './page.module.css';

// Fill in the verified operator details and applicable disclosures before publishing.
const provider = null;
const disclosures = [
  { heading: 'Registereintrag', details: null },
  { heading: 'Umsatzsteuer- und Wirtschafts-Identifikationsnummer', details: null },
  { heading: 'Zuständige Aufsichtsbehörde', details: null },
  { heading: 'Berufsrechtliche Angaben', details: null },
  { heading: 'Redaktionell verantwortlich gemäß § 18 Abs. 2 MStV', details: null },
  { heading: 'Verbraucherstreitbeilegung', details: null },
];
const isDraft = provider === null;

export const metadata = {
  title: 'Impressum | NexStep Europe',
  description: 'Anbieterkennzeichnung und Kontakt für NexStep Europe.',
  ...(isDraft && { robots: { index: false } }),
};

export default function ImpressumPage() {
  return (
    <main lang="de">
      <header className="page-hero">
        <div className="container">
          <h1>Impressum</h1>
        </div>
      </header>

      <div className={`container section ${styles.content}`}>
        {isDraft && (
          <p className={styles.draft}>
            <strong>Entwurf.</strong> Die Angaben zum rechtlichen Betreiber werden noch ergänzt.
          </p>
        )}

        {provider && (
          <section className="page-card">
            <h2>Anbieterkennzeichnung gemäß § 5 DDG</h2>
            <address className={styles.lines}>
              <strong>{provider.legalName}</strong>
              {'\n'}{provider.address}
            </address>
            {provider.representative && (
              <p>Vertreten durch {provider.representative}</p>
            )}
          </section>
        )}

        <section className="page-card">
          <h2>Kontakt</h2>
          <p>NexStep Europe</p>
          <address>
            <a href="mailto:karriere@nexstepeurope.de">karriere@nexstepeurope.de</a>
            <br />
            <a href={phoneHref}>{phoneNumber}</a>
          </address>
        </section>

        {disclosures.filter(({ details }) => details).map(({ heading, details }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p className={styles.lines}>{details}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
