import { useEffect, useState } from 'react'
import './App.css'

type Language = 'fr' | 'en'

const emailAddress = 'contact-us@ingenium-recrutement.fr'
const logoUrl = `${import.meta.env.BASE_URL}ingenium-mark.png`

const metadata = {
  fr: {
    title: 'Ingenium Recrutement | Talents d’exception. Solutions sur mesure.',
    description:
      'Ingenium Recrutement accompagne les entreprises dans le recrutement de talents du logiciel.',
  },
  en: {
    title: 'Ingenium Recrutement | Exceptional talent. Tailored solutions.',
    description:
      'Ingenium Recrutement helps companies find exceptional software engineering talent.',
  },
} satisfies Record<Language, { title: string; description: string }>

const copy = {
  fr: {
    skip: 'Aller au contenu',
    nav: [
      ['approche', 'Notre approche'],
      ['expertises', 'Expertises'],
      ['equipe', 'À propos'],
    ],
    contact: 'Parlons de votre besoin',
    eyebrow: 'Cabinet de recrutement · Ingénierie logicielle',
    headline: <>Les bons talents.<br />Les bons défis.</>,
    intro:
      'Nous rapprochons les entreprises des talents qui font avancer le logiciel. Une approche directe, exigeante et menée par des ingénieurs.',
    explore: 'Découvrir notre approche',
    note: 'Recrutement spécialisé · France',
    sectionLabel: 'Une chasse ciblée, pas du volume',
    approachTitle: <>Comprendre le métier<br />avant de chercher le talent.</>,
    approachIntro:
      'Notre culture d’ingénieurs nous permet de comprendre les enjeux techniques, de dialoguer avec précision et de qualifier chaque rencontre avec attention.',
    steps: [
      {
        number: '01',
        title: 'Cadrer',
        text: 'Nous prenons le temps de comprendre votre contexte, votre équipe et les compétences dont vous avez réellement besoin.',
      },
      {
        number: '02',
        title: 'Identifier',
        text: 'Nous menons une recherche directe et ciblée auprès de profils pertinents du marché logiciel.',
      },
      {
        number: '03',
        title: 'Connecter',
        text: 'Nous évaluons les motivations et accompagnons chaque échange jusqu’à une décision éclairée.',
      },
    ],
    expertiseLabel: 'Les métiers du logiciel',
    expertiseTitle: <>La technique évolue.<br />La compréhension reste.</>,
    expertiseIntro:
      'Du développement aux équipes qui conçoivent, sécurisent et font évoluer les produits numériques.',
    expertiseAreas: [
      ['01', 'Développement logiciel', 'Backend · frontend · full-stack'],
      ['02', 'Data & intelligence artificielle', 'Data engineering · machine learning · IA'],
      ['03', 'Cloud & infrastructure', 'Cloud · DevOps · plateformes'],
      ['04', 'Cybersécurité', 'Sécurité applicative · architecture'],
      ['05', 'Produit & leadership tech', 'Product · engineering management'],
    ],
    teamLabel: 'Deux associés. Une même exigence.',
    teamTitle: <>Le terrain technique,<br />au cœur du recrutement.</>,
    teamIntro:
      'Nous avons créé Ingenium avec une conviction : un recrutement réussi commence par une compréhension concrète du métier, de son environnement et des personnes qui l’exercent.',
    founders: [
      ['Julien', 'Co-fondateur · Ingénieur', 'Parcours, expertises et quelques mots sur Julien à ajouter.'],
      ['Wael', 'Co-fondateur · Ingénieur', 'Parcours, expertises et quelques mots sur Wael à ajouter.'],
    ],
    contactLabel: 'Faisons avancer vos projets',
    contactTitle: <>Un poste clé à pourvoir ?<br />Parlons-en.</>,
    contactIntro:
      'Vous recrutez dans le logiciel ou envisagez votre prochain défi ? Écrivez-nous, nous serons ravis d’échanger.',
    writeEmail: 'Écrivez-nous',
    location: 'Basés en France · disponibles partout',
    footerTagline: 'Talents d’exception. Solutions sur mesure.',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    legalTitle: 'Informations légales à compléter',
    legalText:
      'Raison sociale : à compléter · Forme juridique : à compléter · Adresse : à compléter · SIREN/SIRET : à compléter · Directeur de publication : à compléter · Hébergeur : GitHub Pages. Ces informations doivent être vérifiées et complétées avant la mise en ligne.',
    privacyTitle: 'Confidentialité',
    privacyText:
      'Ce site vitrine ne comporte ni formulaire, ni cookies publicitaires, ni outil de suivi. Si vous nous contactez par e-mail, votre message est transmis à votre messagerie et traité pour répondre à votre demande. Les mentions d’identité du responsable et les durées de conservation restent à préciser avant la mise en ligne.',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    switchLanguage: 'English',
  },
  en: {
    skip: 'Skip to content',
    nav: [
      ['approche', 'Our approach'],
      ['expertises', 'Expertise'],
      ['equipe', 'About us'],
    ],
    contact: 'Let’s talk',
    eyebrow: 'Recruitment firm · Software engineering',
    headline: <>The right talent.<br />The right challenge.</>,
    intro:
      'We connect businesses with the people who move software forward. A direct, thoughtful approach led by engineers.',
    explore: 'Discover our approach',
    note: 'Specialist recruitment · France',
    sectionLabel: 'Focused search, not volume',
    approachTitle: <>Understand the work<br />before finding the talent.</>,
    approachIntro:
      'Our engineering background helps us understand technical challenges, speak with precision, and give every introduction the attention it deserves.',
    steps: [
      {
        number: '01',
        title: 'Define',
        text: 'We take the time to understand your context, your team, and the skills you actually need.',
      },
      {
        number: '02',
        title: 'Identify',
        text: 'We conduct a focused, direct search for relevant people across the software market.',
      },
      {
        number: '03',
        title: 'Connect',
        text: 'We understand motivations and support every conversation through to an informed decision.',
      },
    ],
    expertiseLabel: 'Across software',
    expertiseTitle: <>Technology changes.<br />Understanding matters.</>,
    expertiseIntro:
      'From software development to the teams building, protecting, and evolving digital products.',
    expertiseAreas: [
      ['01', 'Software development', 'Backend · frontend · full-stack'],
      ['02', 'Data & artificial intelligence', 'Data engineering · machine learning · AI'],
      ['03', 'Cloud & infrastructure', 'Cloud · DevOps · platforms'],
      ['04', 'Cybersecurity', 'Application security · architecture'],
      ['05', 'Product & tech leadership', 'Product · engineering management'],
    ],
    teamLabel: 'Two partners. One shared standard.',
    teamTitle: <>Technical experience,<br />at the heart of recruitment.</>,
    teamIntro:
      'We founded Ingenium with a conviction: successful recruitment starts with a practical understanding of the work, its environment, and the people who do it.',
    founders: [
      ['Julien', 'Co-founder · Engineer', 'Add Julien’s background, areas of expertise, and a short introduction.'],
      ['Wael', 'Co-founder · Engineer', 'Add Wael’s background, areas of expertise, and a short introduction.'],
    ],
    contactLabel: 'Let’s move your projects forward',
    contactTitle: <>Hiring for a key role?<br />Let’s talk.</>,
    contactIntro:
      'Hiring in software, or exploring your next challenge? Send us a note — we would be glad to talk.',
    writeEmail: 'Send us an email',
    location: 'Based in France · working everywhere',
    footerTagline: 'Exceptional talent. Tailored solutions.',
    legal: 'Legal notice',
    privacy: 'Privacy',
    legalTitle: 'Legal information to be completed',
    legalText:
      'Company name: to be completed · Legal form: to be completed · Address: to be completed · Company registration number: to be completed · Publishing director: to be completed · Hosting provider: GitHub Pages. Verify and complete this information before launch.',
    privacyTitle: 'Privacy',
    privacyText:
      'This information site has no contact form, advertising cookies, or tracking tools. If you contact us by email, your message is sent to your email provider and handled to respond to your enquiry. The data controller details and retention periods still need to be specified before launch.',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    switchLanguage: 'Français',
  },
} satisfies Record<Language, object>

function App() {
  const [language, setLanguage] = useState<Language>('fr')
  const [menuOpen, setMenuOpen] = useState(false)
  const text = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = metadata[language].title
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (description) {
      description.content = metadata[language].description
    }
  }, [language])

  return (
    <>
      <a className="skip-link" href="#contenu">
        {text.skip}
      </a>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Ingenium Recrutement — accueil">
          <img src={logoUrl} alt="" width="42" height="42" />
          <span className="brand-wordmark">
            <span>INGENIUM</span>
            <span>RECRUTEMENT</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? text.menuClose : text.menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label={language === 'fr' ? 'Navigation principale' : 'Main navigation'}
        >
          {text.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            {text.contact} <span aria-hidden="true">↗</span>
          </a>
          <button
            className="language-toggle"
            type="button"
            aria-label={language === 'fr' ? 'Switch language to English' : 'Changer la langue en français'}
            onClick={() => {
              setLanguage(language === 'fr' ? 'en' : 'fr')
              setMenuOpen(false)
            }}
          >
            {text.switchLanguage}
          </button>
        </nav>
      </header>

      <main id="contenu">
        <section className="hero section-wrap" id="accueil" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{text.eyebrow}</p>
            <h1 id="hero-title">{text.headline}</h1>
            <p className="hero-intro">{text.intro}</p>
            <div className="hero-actions">
              <a className="button button-light" href="#contact">
                {text.contact} <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#approche">
                {text.explore} <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="hero-note">{text.note}</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-outer" />
            <div className="hero-orbit orbit-middle" />
            <div className="hero-orbit orbit-inner" />
            <img className="hero-mark" src={logoUrl} alt="" />
            <span className="hero-coordinate coordinate-top">TALENT <b>×</b> EXPERTISE</span>
            <span className="hero-coordinate coordinate-bottom">INGENIUM · FRANCE</span>
            <span className="hero-spark spark-one" />
            <span className="hero-spark spark-two" />
          </div>
          <span className="hero-index" aria-hidden="true">01 / 05</span>
        </section>

        <section className="section-wrap approach section-pad" id="approche" aria-labelledby="approach-title">
          <div className="section-heading">
            <p className="eyebrow">{text.sectionLabel}</p>
            <h2 id="approach-title">{text.approachTitle}</h2>
          </div>
          <div className="approach-detail">
            <p>{text.approachIntro}</p>
            <div className="step-list">
              {text.steps.map((step) => (
                <article className="step" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  <span className="step-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="expertise section-pad" id="expertises" aria-labelledby="expertise-title">
          <div className="section-wrap expertise-inner">
            <div className="expertise-heading">
              <p className="eyebrow">{text.expertiseLabel}</p>
              <h2 id="expertise-title">{text.expertiseTitle}</h2>
              <p>{text.expertiseIntro}</p>
            </div>
            <div className="expertise-list">
              {text.expertiseAreas.map(([number, title, detail]) => (
                <article className="expertise-item" key={number}>
                  <span className="expertise-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <span className="expertise-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
            <img className="expertise-watermark" src={logoUrl} alt="" />
          </div>
        </section>

        <section className="section-wrap team section-pad" id="equipe" aria-labelledby="team-title">
          <div className="team-copy">
            <p className="eyebrow">{text.teamLabel}</p>
            <h2 id="team-title">{text.teamTitle}</h2>
            <p>{text.teamIntro}</p>
          </div>
          <div className="founder-list">
            {text.founders.map(([name, role, detail], index) => (
              <article className="founder-card" key={name}>
                <div className={`founder-placeholder founder-placeholder-${index + 1}`} aria-hidden="true">
                  <span>{name.slice(0, 1)}</span>
                  <span className="portrait-caption">{language === 'fr' ? 'PORTRAIT À AJOUTER' : 'PORTRAIT TO COME'}</span>
                </div>
                <div className="founder-meta">
                  <div>
                    <h3>{name}</h3>
                    <p className="founder-role">{role}</p>
                  </div>
                  <p className="founder-detail">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" />{text.contactLabel}</p>
              <h2 id="contact-title">{text.contactTitle}</h2>
              <p className="contact-intro">{text.contactIntro}</p>
              <a className="button button-light contact-button" href={`mailto:${emailAddress}`}>
                {text.writeEmail} <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-email" href={`mailto:${emailAddress}`}>{emailAddress}</a>
            </div>
            <div className="contact-aside">
              <img src={logoUrl} alt="" width="76" height="76" />
              <span>{text.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a className="brand footer-brand" href="#accueil" aria-label="Ingenium Recrutement — accueil">
            <img src={logoUrl} alt="" width="38" height="38" />
            <span className="brand-wordmark">
              <span>INGENIUM</span>
              <span>RECRUTEMENT</span>
            </span>
          </a>
          <p className="footer-tagline">{text.footerTagline}</p>
          <div className="footer-legal">
            <a href="#mentions-legales">{text.legal}</a>
            <a href="#confidentialite">{text.privacy}</a>
          </div>
          <p className="footer-copyright">© {new Date().getFullYear()} Ingenium Recrutement</p>
        </div>
        <div className="section-wrap footer-details">
          <details id="mentions-legales">
            <summary>{text.legalTitle}</summary>
            <p>{text.legalText}</p>
          </details>
          <details id="confidentialite">
            <summary>{text.privacyTitle}</summary>
            <p>{text.privacyText}</p>
          </details>
        </div>
      </footer>
    </>
  )
}

export default App
