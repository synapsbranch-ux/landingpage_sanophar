import { brand, businessSchema, mapLink, phoneLink } from './site';

const optical = brand.id === 'opti-soins';
const nav = optical
  ? [['services', 'Nos services'], ['adresses', 'Nos cliniques']]
  : [['entreprise', 'L’entreprise'], ['partenaires', 'Partenaires']];

function Logo({ footer = false }) {
  return (
    <a href="#accueil" className={footer ? 'wordmark footer-mark' : 'wordmark'} aria-label={brand.name + ' – accueil'}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/visuels/logo.webp" alt="" width="42" height="42" />
      <span>{brand.name}</span>
    </a>
  );
}

function Button({ href, children, kind = 'primary' }) {
  return <a className={'button button--' + kind} href={href}>{children}</a>;
}

function Photo({ name, alt, hero = false }) {
  const file = '/visuels/' + name;
  const sizes = hero
    ? '(max-width: 800px) calc(100vw - 40px), (max-width: 1336px) 48vw, 650px'
    : '(max-width: 800px) calc(100vw - 40px), (max-width: 1336px) 46vw, 610px';
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="photo"
      alt={alt}
      width="1440"
      height="960"
      src={file + '-960.webp'}
      srcSet={file + '-640.webp 640w, ' + file + '-960.webp 960w, ' + file + '-1440.webp 1440w'}
      sizes={sizes}
      fetchPriority={hero ? 'high' : undefined}
      loading={hero ? undefined : 'lazy'}
      decoding="async"
    />
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav aria-label="Navigation principale">
          {nav.map(([id, name]) => <a key={id} href={'#' + id}>{name}</a>)}
        </nav>
        <Button href={optical ? '#adresses' : '#contact'} kind="header">
          {optical ? 'Rendez-vous' : 'Contact'}
        </Button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="pied-de-page" className="site-footer">
      <div className="container footer-top">
        <div>
          <Logo footer />
          <p>{brand.activity} en Haïti</p>
        </div>
        <nav aria-label="Navigation de pied de page">
          {nav.map(([id, name]) => <a key={id} href={'#' + id}>{name}</a>)}
          <a href={optical ? '#rendez-vous' : '#contact'}>Contact</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <small>© {brand.name}</small>
        <small>Photographies d’illustration</small>
      </div>
    </footer>
  );
}

function Hero() {
  const { hero } = brand;
  const secondary = {
    'plurimed': ['Découvrir Plurimed', '#entreprise'],
    'sanophar': ['Notre activité', '#entreprise'],
    'opti-soins': ['Explorer les services', '#services'],
  }[brand.id];
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{hero.label}</p>
          <h1 id="hero-title">{hero.title}<br /><em>{hero.accent}</em></h1>
          <p className="hero-description">{hero.description}</p>
          <div className="actions">
            <Button href={optical ? '#adresses' : '#contact'}>
              {optical ? 'Choisir une clinique' : 'Parler à notre équipe'}
            </Button>
            <Button href={secondary[1]} kind="plain">{secondary[0]}</Button>
          </div>
        </div>
        <div className="hero-media">
          <Photo name="hero" alt={hero.alt} hero />
        </div>
      </div>
    </section>
  );
}

function AudienceCard({ title, children }) {
  return <article className="audience-card"><h3>{title}</h3><p>{children}</p></article>;
}

function Contact() {
  const { location } = brand;
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-panel">
        <div>
          <p className="eyebrow">Contact professionnel</p>
          <h2>Échangeons sur vos besoins.</h2>
          <p>Pour les demandes de partenariat et les informations sur la distribution, contactez directement notre équipe.</p>
          <div className="actions">
            <Button href={phoneLink(location.phones[0])}>Appeler {brand.name.replace(' S.A.', '')}</Button>
            <Button href={mapLink(location.address)} kind="plain">Voir sur Google Maps</Button>
          </div>
        </div>
        <address className="contact-address">
          <span className="eyebrow">Adresse et téléphone</span>
          <strong>{location.street}</strong>
          <span>Delmas 60, Haïti</span>
          {location.phones.map(number => <a key={number} href={phoneLink(number)}>{number}</a>)}
        </address>
      </div>
    </section>
  );
}

function Plurimed() {
  return (
    <>
      <div className="context-bar">
        <div className="container context-inner">
          <span>Importation et distribution</span>
          <span>Médecins et pharmaciens</span>
          <span>Delmas 60, Haïti</span>
        </div>
      </div>
      <section id="entreprise" className="container section pluri-intro">
        <div className="section-heading">
          <p className="eyebrow">À propos de Plurimed</p>
          <h2>De la distribution<br className="desktop-break" /> à la pratique.</h2>
        </div>
        <div className="prose">
          <p>Plurimed S.A. est une entreprise haïtienne d’importation et de distribution de produits pharmaceutiques basée à Delmas 60.</p>
          <p>Vous visitez le site pour découvrir l’entreprise ou vous cherchez un interlocuteur pour votre pharmacie ou établissement de santé ? Retrouvez ici les coordonnées et les démarches pour joindre Plurimed.</p>
        </div>
      </section>
      <section id="partenaires" className="partner-section">
        <div className="container section">
          <div className="section-heading">
            <p className="eyebrow">Partenariats</p>
            <h2>Comment travailler ensemble.</h2>
          </div>
          <div className="audience-grid">
            <AudienceCard title="Pharmacies">Échangez avec l’équipe sur vos besoins d’approvisionnement et les conditions de collaboration.</AudienceCard>
            <AudienceCard title="Médecins">Contactez l’entreprise pour demander des renseignements destinés aux professionnels de la santé.</AudienceCard>
            <AudienceCard title="Établissements de santé">Présentez vos besoins et identifiez le bon interlocuteur pour votre demande de partenariat.</AudienceCard>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}

function Sanophar() {
  return (
    <>
      <section id="entreprise" className="container section sano-intro">
        <div className="intro-photo"><Photo name="entrepot" alt="Illustration d’un espace de distribution avec des rayonnages de colis" /></div>
        <div className="section-heading">
          <p className="eyebrow">À propos de Sanophar</p>
          <h2>Un distributeur<br className="desktop-break" /> basé à Delmas.</h2>
          <p>Sanophar est une entreprise haïtienne active dans l’importation et la distribution de produits pharmaceutiques.</p>
          <p>Le public peut consulter les informations de l’entreprise. Les professionnels peuvent joindre l’équipe pour toute demande concernant l’approvisionnement ou un partenariat.</p>
        </div>
      </section>
      <section id="partenaires" className="partner-section">
        <div className="container section sano-partners">
          <div className="section-heading">
            <p className="eyebrow">Pour les professionnels</p>
            <h2>Votre interlocuteur à Delmas.</h2>
            <Button href="#contact" kind="plain">Voir les coordonnées</Button>
          </div>
          <div className="audience-list">
            <AudienceCard title="Vous représentez une pharmacie">Appelez pour vous renseigner sur les disponibilités et les modalités de distribution.</AudienceCard>
            <AudienceCard title="Vous êtes médecin">Adressez vos demandes d’information professionnelle à l’équipe Sanophar.</AudienceCard>
            <AudienceCard title="Vous représentez un établissement">Présentez votre structure pour échanger sur ses besoins d’approvisionnement.</AudienceCard>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}

function Branch({ branch }) {
  return (
    <article id={branch.id} className="branch-card">
      <div className="branch-pin" aria-hidden="true"><span /></div>
      <h3>{branch.name}</h3>
      <address>
        <strong>{branch.address}</strong>
        <span>{branch.landmark}</span>
      </address>
      <div className="branch-actions">
        <a className="branch-phone" href={phoneLink(branch.phone)} aria-label={'Appeler la clinique de ' + branch.name + ' au ' + branch.phone}>
          {branch.phone}
        </a>
        <a href={mapLink(branch.map)} aria-label={'Itinéraire vers la clinique de ' + branch.name}>Itinéraire</a>
      </div>
    </article>
  );
}

function ServiceCard({ name, alt, title, children }) {
  return (
    <article className="service-card">
      <div className="service-photo"><Photo name={name} alt={alt} /></div>
      <div className="service-copy"><h3>{title}</h3><p>{children}</p></div>
    </article>
  );
}

function OptiSoins() {
  return (
    <>
      <div className="context-bar">
        <nav className="container context-inner" aria-label="Accès direct aux succursales">
          {brand.branches.map(branch => <a key={branch.id} href={'#' + branch.id}>{branch.name}</a>)}
        </nav>
      </div>
      <section id="services" className="container section">
        <div className="section-heading opti-heading">
          <p className="eyebrow">Les services Opti-Soins</p>
          <h2>De la consultation aux lunettes.</h2>
        </div>
        <div className="service-grid">
          <ServiceCard name="examen" alt="Illustration d’un examen des yeux à la lampe à fente" title="Ophtalmologie">
            Demandez une consultation pour faire examiner vos yeux ou assurer le suivi de votre santé visuelle.
          </ServiceCard>
          <ServiceCard name="lunettes" alt="Monture de lunettes translucide de couleur ambrée" title="Lunetterie">
            Explorez les montures et échangez avec l’équipe sur les verres adaptés à votre ordonnance.
          </ServiceCard>
        </div>
        <div className="orl-row">
          <div>
            <h3>Consultations ORL</h3>
            <p>Contactez la clinique pour connaître les disponibilités en oto-rhino-laryngologie.</p>
          </div>
          <Button href="#adresses" kind="plain">Trouver une clinique</Button>
        </div>
      </section>
      <section id="adresses" className="branch-section">
        <div className="container section">
          <div className="section-heading opti-heading">
            <p className="eyebrow">Nos succursales</p>
            <h2>Trouvez votre clinique.</h2>
            <p>Appelez la succursale de votre choix pour prendre rendez-vous.</p>
          </div>
          <div className="branch-grid">
            {brand.branches.map(branch => <Branch key={branch.id} branch={branch} />)}
          </div>
        </div>
      </section>
      <section id="rendez-vous" className="container section visit">
        <div className="section-heading">
          <p className="eyebrow">Préparer votre visite</p>
          <h2>Avant de venir.</h2>
          <a className="text-link" href={'mailto:' + brand.email}>Écrire à Opti-Soins</a>
        </div>
        <div className="faq">
          <details>
            <summary>Comment prendre rendez-vous ?</summary>
            <p>Appelez la succursale de votre choix pour convenir d’un jour et d’une heure. Mentionnez le service souhaité lors de votre appel.</p>
          </details>
          <details>
            <summary>Que puis-je apporter à ma consultation ?</summary>
            <p>Si vous en avez, apportez vos lunettes actuelles, votre ordonnance et les résultats de vos examens précédents.</p>
          </details>
          <details>
            <summary>Où vérifier les horaires et les services ?</summary>
            <p>Contactez directement la succursale concernée pour connaître ses horaires et les disponibilités du service souhaité.</p>
          </details>
        </div>
      </section>
    </>
  );
}

const content = { plurimed: Plurimed, sanophar: Sanophar, 'opti-soins': OptiSoins };

export default function Home() {
  const Content = content[brand.id];
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <div id="accueil" />
        <Hero />
        <Content />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(businessSchema()).replace(/</g, '\\u003c'),
      }} />
    </>
  );
}
