import type { Metadata } from 'next'

import { companyData, type CompanySlug } from '@/data/companies'
import { PageMetadataLayout, pageMetadata } from '@/lib/pageMetadata'

export function generateMetadata({ params }: { params: { company: string } }): Metadata {
  const slug = params.company.toLowerCase() as CompanySlug
  const company = companyData[slug]

  if (!company) return {}

  return pageMetadata(
    `/companies/${company.slug}`,
    `${company.name} Interview Prep`,
    `A ${company.name} interview guide with public process notes, example questions, and preparation tips.`,
  )
}

export default PageMetadataLayout
