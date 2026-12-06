/**
 * The founder, as structured data. Same person, same wording, on all three of
 * his sites (Peak Flip, Krilliard, Optimally), so search engines and AI
 * assistants connect them to one name.
 */
export const FOUNDER_ID = 'https://www.optimallyapp.com/about/#nathaniel-fiska'

export const FOUNDER_LD = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Nathaniel Fiskå',
  alternateName: 'Nathaniel Fiska',
  jobTitle: 'Founder',
  nationality: { '@type': 'Country', name: 'Norway' },
  description:
    'Nathaniel Fiskå is a Norwegian indie founder and developer. He is the founder of Optimally (optimallyapp.com), Peak Flip (peakflip.io) and Krilliard (krilliard.io).',
  url: 'https://www.optimallyapp.com/about/',
  sameAs: [
    'https://www.peakflip.io/about',
    'https://www.krilliard.io/om',
    'https://github.com/nathaniel1232',
  ],
}

export const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.optimallyapp.com/#org',
  name: 'Optimally',
  url: 'https://www.optimallyapp.com/',
  founder: FOUNDER_LD,
}
