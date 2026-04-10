export type CompanyWebsiteThemeId = 'om-apex' | 'om-ai' | 'om-scm' | 'om-luxe'

export interface CompanyWebsiteTheme {
  id: CompanyWebsiteThemeId
  companyName: string
  website: string
  tagline: string
  fonts: {
    heading: string
    body: string
  }
  palette: {
    primary: string
    primaryDark: string
    accent: string
    pageBackground: string
    shellSurface: string
    shellBorder: string
    footerBackground: string
    footerBorder: string
    mutedText: string
  }
  notes: string
}

/**
 * Portfolio website theme tokens after the TASK-273 refresh.
 *
 * These are the shared reference values for the public websites:
 * - Om Apex Holdings
 * - Om AI Solutions
 * - Om Supply Chain
 * - Om Luxe Properties
 *
 * The goal is to keep the portfolio visually related without flattening
 * each company into the same color system.
 */
export const companyWebsiteThemes: Record<CompanyWebsiteThemeId, CompanyWebsiteTheme> = {
  'om-apex': {
    id: 'om-apex',
    companyName: 'Om Apex Holdings',
    website: 'https://omapex.com',
    tagline: "Investing in tomorrow's leaders.",
    fonts: {
      heading: "'Philosopher', serif",
      body: "'Manrope', sans-serif",
    },
    palette: {
      primary: '#C9A227',
      primaryDark: '#A98518',
      accent: '#1E4D7C',
      pageBackground: '#FBF7EF',
      shellSurface: '#FFFDF8',
      shellBorder: '#EADAB0',
      footerBackground: '#FFFFFF',
      footerBorder: '#E2DFD7',
      mutedText: '#64748B',
    },
    notes:
      'Parent-company palette: softened ivory and gold with navy used as structural contrast. The visual direction is calm, premium, and portfolio-led rather than product-heavy.',
  },
  'om-ai': {
    id: 'om-ai',
    companyName: 'Om AI Solutions',
    website: 'https://omaisolutions.com',
    tagline: 'Intelligent Backbone for Your Business.',
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Space Grotesk', sans-serif",
    },
    palette: {
      primary: '#1E4D7C',
      primaryDark: '#163B60',
      accent: '#C9A227',
      pageBackground: '#EDF4FB',
      shellSurface: '#F8FCFF',
      shellBorder: '#C4D6EA',
      footerBackground: '#FFFFFF',
      footerBorder: '#D1DFEF',
      mutedText: '#60708A',
    },
    notes:
      'AI site palette: soothing light blue surfaces with navy structure and restrained gold accent. This is the cleanest and calmest of the four business-site themes.',
  },
  'om-scm': {
    id: 'om-scm',
    companyName: 'Om Supply Chain',
    website: 'https://omsupplychain.com',
    tagline: 'Optimizing the flow of business.',
    fonts: {
      heading: "'Work Sans', sans-serif",
      body: "'Work Sans', sans-serif",
    },
    palette: {
      primary: '#6B5A41',
      primaryDark: '#564835',
      accent: '#C9A227',
      pageBackground: '#F8F3EB',
      shellSurface: '#FCF9F4',
      shellBorder: '#CCB8A5',
      footerBackground: '#FBF6F0',
      footerBorder: '#CCB8A5',
      mutedText: '#6B7280',
    },
    notes:
      'Supply Chain palette: earth-brown instead of orange, paired with warm parchment surfaces. The intent is grounded operational credibility rather than loud consulting-site energy.',
  },
  'om-luxe': {
    id: 'om-luxe',
    companyName: 'Om Luxe Properties',
    website: 'https://www.omluxeproperties.com',
    tagline: 'Luxury Vacation Rentals',
    fonts: {
      heading: "'Noto Serif', serif",
      body: "'Noto Sans', sans-serif",
    },
    palette: {
      primary: '#2E7D32',
      primaryDark: '#245F27',
      accent: '#C9A227',
      pageBackground: '#F6FBF7',
      shellSurface: '#FFFFFF',
      shellBorder: '#D0DFD4',
      footerBackground: '#F5FAF6',
      footerBorder: '#D0DFD4',
      mutedText: '#6B7280',
    },
    notes:
      'Luxe remains the lightest-touch theme because the property media carries most of the emotional weight. Green is used as a restrained hospitality accent, not as a dominant wash.',
  },
}

export function getCompanyWebsiteTheme(id: CompanyWebsiteThemeId): CompanyWebsiteTheme {
  return companyWebsiteThemes[id]
}
