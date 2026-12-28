// Stores certificates and groups them into pages for the Learnings chapter.

const certificates = [
  {
    title: 'Machine Learning with R',
    issuer: 'Cognitive Class · SRM University',
    date: 'March 2026',
    href: 'https://courses.srmuh.skillsnetwork.site/certificates/4f52f49066fb47eaa66ca621c4e7a227',
  },
  {
    title: 'Data Science Methodology',
    issuer: 'IBM · SRM University',
    date: 'April 2025',
    href: 'https://courses.srmuh.skillsnetwork.site/certificates/de545a7e3b9a4a7baf4c8a34bbae1d35',
  },
  {
    title: 'Introduction to Python',
    issuer: 'IBMCE · SRM University',
    date: 'December 2024',
    href: 'https://courses.srmuh.skillsnetwork.site/certificates/841790b2c8d24ff38128f5ff527086cc',
  },
]

const certificatePages = []

for (let i = 0; i < certificates.length; i += 3) {
  certificatePages.push({
    heading: 'Certificates.',
    lead : 'A few lessons I’ve carried into my projects.',
    certificates: certificates.slice(i, i + 3),
  })
}

export const learningStories = [
  ...certificatePages,
]