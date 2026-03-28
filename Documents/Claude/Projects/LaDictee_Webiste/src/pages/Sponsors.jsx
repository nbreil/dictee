import { useLanguage } from '../context/LanguageContext'
import './Sponsors.css'

const sponsors = [
  {
    tier: 'gold',
    items: [
      { name: 'Alliance Française', logo: 'AF' },
      { name: 'Ministère de la Culture', logo: 'MC' },
    ],
  },
  {
    tier: 'silver',
    items: [
      { name: 'Fondation Francophonie', logo: 'FF' },
      { name: 'Éditions Larousse', logo: 'EL' },
      { name: 'TV5Monde', logo: 'TV' },
    ],
  },
  {
    tier: 'bronze',
    items: [
      { name: 'Librairie du Quartier', logo: 'LQ' },
      { name: 'Café des Lettres', logo: 'CL' },
      { name: 'Institut Voltaire', logo: 'IV' },
      { name: 'Le Petit Journal', logo: 'PJ' },
    ],
  },
]

const tierLabels = {
  fr: { gold: 'Partenaires Or', silver: 'Partenaires Argent', bronze: 'Partenaires Bronze' },
  en: { gold: 'Gold Partners', silver: 'Silver Partners', bronze: 'Bronze Partners' },
}

export default function Sponsors() {
  const { t, lang } = useLanguage()

  return (
    <div className="sponsors-page">
      <div className="page-header">
        <h1>{t('sponsors_title')}</h1>
        <p>{t('sponsors_subtitle')}</p>
      </div>

      <div className="section">
        <div className="container">
          {sponsors.map(({ tier, items }) => (
            <div key={tier} className="sponsor-tier">
              <h3 className="tier-label">{tierLabels[lang][tier]}</h3>
              <div className={`sponsors-grid tier-${tier}`}>
                {items.map((sponsor) => (
                  <div key={sponsor.name} className="sponsor-card card">
                    <div className="sponsor-logo">{sponsor.logo}</div>
                    <p className="sponsor-name">{sponsor.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section section-alt">
        <div className="container sponsor-cta">
          <h2>{t('sponsors_become')}</h2>
          <p>{t('sponsors_become_desc')}</p>
          <a href="mailto:partenaires@ladictee.org" className="btn btn-primary">
            {t('sponsors_contact')}
          </a>
        </div>
      </div>
    </div>
  )
}
