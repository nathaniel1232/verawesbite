import type { Metadata, Viewport } from 'next'
import { asset } from '@/lib/asset'
import './globals.css'

import { SITE_URL } from '@/lib/site'
import { StoreLinkLocaliser } from '@/components/store-link'
import { ORG_LD } from '@/lib/founder'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: 'mhTplW7OST76pf1G5XCAxCUChy-YCVfARLoHZkP-sWc',
  },
  /* NO EM DASHES, INCLUDING HERE. These are user-visible: the title shows in
     the browser tab and the og: pair is what every link preview renders. The
     house rule applies to them like any other copy. */
  title: {
    default: 'Optimally · Real food. A clearer way to eat.',
    template: '%s · Optimally',
  },
  authors: [{ name: 'Nathaniel Fiskå', url: 'https://www.optimallyapp.com/about/' }],
  creator: 'Nathaniel Fiskå',
  description:
    'Understand your food with Optimally. Explore ingredients, whole-food meal ideas, micronutrients, and the thinking behind our approach.',
  icons: {
    icon: asset('/veramark.png'),
    apple: asset('/appicon.png'),
  },
  openGraph: {
    title: 'Optimally · Real food. A clearer way to eat.',
    description: 'Your everyday companion for understanding food.',
    images: [asset('/appicon.png')],
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#F6F6F8',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Through asset(), because Next leaves url() in CSS alone and a bare
            /fonts/… 404s on the project-page deployment. Preloaded because it
            is the face every heading is set in and swap-in is visible. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/fonts/Satoshi-Variable.woff2')}
          crossOrigin="anonymous"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `@font-face{font-family:"Satoshi";src:url("${asset(
              '/fonts/Satoshi-Variable.woff2',
            )}") format("woff2-variations");font-weight:300 900;font-style:normal;font-display:swap}`,
          }}
        />
      </head>
      <body>
        {children}
        <StoreLinkLocaliser />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORG_LD).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  )
}
