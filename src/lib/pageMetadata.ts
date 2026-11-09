import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { SITE_NAME, SITE_URL } from '@/lib/site'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@devxgroup',
      site: '@devxgroup',
    },
  }
}

export function PageMetadataLayout({ children }: { children: ReactNode }) {
  return children
}
