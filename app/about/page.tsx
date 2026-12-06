import type { Metadata } from 'next'
import Link from 'next/link'
import { Prose } from '@/components/site'
import { FOUNDER_LD } from '@/lib/founder'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Optimally was founded by Nathaniel Fiskå, a Norwegian indie founder and developer who also founded Peak Flip and Krilliard.',
  alternates: { canonical: '/about/' },
}

export default function About() {
  return (
    <Prose title="About Optimally">
      <p>
        Optimally is an iPhone app that scans food and explains what is
        actually in it, with a whole-food alternative first. It was founded and
        built by <strong>Nathaniel Fiskå</strong>.
      </p>

      <h2>The founder</h2>
      <p>
        Nathaniel Fiskå is a Norwegian indie founder and developer. He founded
        Optimally, designed the app, wrote the scoring rules and answers the
        email himself.
      </p>
      <p>
        He is also the founder of{' '}
        <a href="https://www.peakflip.io/">Peak Flip</a>, a free ski trick game
        that runs in the browser, and{' '}
        <a href="https://www.krilliard.io/">Krilliard</a>, a Norwegian category
        quiz where the rarest answers score the most.
      </p>

      <h2>Get in touch</h2>
      <p>
        See <Link href="/contact/">Contact</Link>. Email goes straight to
        Nathaniel.
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Optimally',
            url: 'https://www.optimallyapp.com/about/',
            mainEntity: FOUNDER_LD,
          }).replace(/</g, '\\u003c'),
        }}
      />
    </Prose>
  )
}
