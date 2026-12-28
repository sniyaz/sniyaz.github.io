export const SITE = {
  title: 'Fieldnotes',
  author: 'Alex Rivera',
  role: 'Software Engineer & Designer',
  tagline: 'Notes on software craft, quiet interfaces, and small tools.',
  description:
    'A personal blog exploring crisp interfaces, engineering systems, and thoughtful software.',
  url: 'https://sniyaz.github.io/blog',
  email: 'hello@example.com',
  location: 'San Francisco, CA',
  nav: [
    { label: 'Writing', href: '/writing' },
    { label: 'Studio', href: '/studio' },
    { label: 'About', href: '/about' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/sniyaz' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'RSS', href: '/rss.xml' },
  ],
} as const;
