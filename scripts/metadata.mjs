import fs from 'node:fs';
import { profile, projects } from '../src/profile.js';
const url = 'https://anita-portfolio-work.vercel.app/';
const schema = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': `${url}#person`, name: profile.name, url, jobTitle: 'Frontend Developer', email: profile.email, sameAs: [profile.github, profile.linkedin], knowsAbout: ['React.js', 'Next.js', 'React Native', 'JavaScript', 'TypeScript'] },
  ...projects.filter(project => project.url).map(project => ({ '@type': 'CreativeWork', name: project.name, url: project.url, description: project.description, image: new URL(project.image, url).href, contributor: { '@id': `${url}#person` } })),
] };
const file = 'index.html';
let html = fs.readFileSync(file, 'utf8');
html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
fs.writeFileSync(file, html);
