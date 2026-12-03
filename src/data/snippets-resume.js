/*
 * Copyright (c) 2026 Cristian D. Moreno — @Kyonax
 * Distributed under the terms of GPL-2.0-only — see LICENSE.
 */

/*
 * snippets-resume.js — the resume page's body copy, read only by
 * views/resume.vue. `resume.download-aria` and `.tooltip` stay in the core
 * because the always-present hud-nav labels its download control with them,
 * and `.meta` / `.breadcrumb` stay for the JSON-LD builders.
 */
export const TRANSLATIONS_RESUME = {
  'en': {
    'kyo-web': {
      'resume': {
        'role-line': 'Senior Software Engineer &#124; Full-Stack (React, Vue, Node.js)',
        'contact': [
          {
            'text': 'Villavicencio/Colombia',
            'href': '',
          },
          {
            'text': '+57 302 253 9479',
            'href': '',
          },
          {
            'text': 'kyonax.corp&#64;gmail.com',
            'href': 'mailto:kyonax.corp{\'@\'}gmail.com',
            'tip': 'Send me an email',
          },
          {
            'text': 'linkedin.com/in/kyonax',
            'href': 'https://www.linkedin.com/in/kyonax/',
            'tip': 'LinkedIn profile',
          },
          {
            'text': 'github.com/Kyonax',
            'href': 'https://github.com/Kyonax',
            'tip': 'GitHub profile',
          },
          {
            'text': 'orcid.org/0009-0006-4459-5538',
            'href': 'https://orcid.org/0009-0006-4459-5538',
            'tip': 'Open Researcher & Contributor ID',
          },
          {
            'text': 'kyonax.com',
            'href': 'https://kyonax.com',
            'tip': 'Personal Site',
          },
        ],
        'entries': {
          'brightrac': {
            'period': '07/2026 – 10/2026',
            'location': 'Remote - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'AgileEngine',
                'href': 'https://agileengine.com',
                'tip': 'US software engineering partner',
              },
              {
                'name': 'Brightrac',
                'href': 'https://www.brightrac.com',
                'tip': 'US public sector payment solutions firm',
              },
            ],
          },
          'agile-engine': {
            'period': '10/2025 – 05/2026',
            'location': 'Remote - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'AgileEngine',
                'href': 'https://agileengine.com',
                'tip': 'US software engineering partner',
              },
              {
                'name': 'Madison Reed',
                'href': 'https://www.madison-reed.com/',
                'tip': 'US hair care brand, ~500k monthly visits',
              },
            ],
          },
          'zeronet': {
            'period': '01/2018 – Present',
            'location': 'Remote - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Zerønet Labs',
                'href': 'https://github.com/zeronet-labs',
                'tip': 'Full-Stack & AI development studio',
              },
            ],
          },
          'softtek': {
            'period': '11/2023 – 07/2025',
            'location': 'Remote - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Softtek',
                'href': 'https://softtek.com',
                'tip': 'LATAM digital transformation firm',
              },
              {
                'name': 'Maritz',
                'href': 'https://www.maritz.com',
                'tip': 'US customer and employee experience company',
              },
            ],
          },
          'cabeza-rota': {
            'period': '10/2020 – 11/2023',
            'location': 'Remote - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Cabeza Rota',
                'href': 'https://cabezarota.co',
                'tip': 'Creative and web development studio',
              },
            ],
          },
        },
        'summary-title': 'SUMMARY',
        'education-title': 'EDUCATION',
        'tech-label': 'Additional technologies',
        'signoff': 'Cristian D. Moreno - Resume',
        'summary': 'Builds performant, scalable architectures for e-commerce, SaaS, product pages, implementing proper SEO and accessibility, with 8 years of <strong>full-stack</strong> and <strong>UI/UX design</strong> experience, including npm packages, <strong>design systems</strong>, experience integrating <strong>agentic workflows</strong>, automation, and AI-orchestration systems.',
        'tech': {
          'brightrac': 'Tailwind CSS, shadcn/ui, TanStack Table, Supabase, Better Auth, Resend, React Email, PostHog, Vercel, ESLint',
          'agile-engine': 'JavaScript, HTML5, CSS3, Pug, Stylus, Vue Router, Segment, LiteLLM, A/B Testing, Google Analytics 4 (GA4)',
          'zeronet': 'Nuxt.js, Material UI, Styled Components, Turbopack, Bash, Sentry, Segment',
          'softtek': 'JavaScript, Bash, HTML5, CSS3, Code Splitting, Lazy Loading, Figma, PostCSS, Babel',
          'cabeza-rota': 'Adobe Suite (Photoshop, Illustrator, Premiere Pro, After Effects), Redux, Recoil, Zustand, Context API, GraphQL, Apollo, WebSockets, MongoDB',
        },
        'education': [
          {
            'period': '2018 – 2020',
            'school': 'Universidad de los Llanos',
            'place': 'Villavicencio/Colombia',
            'detail': '<strong>Systems Engineering - Relevant Completed Subjects:</strong> Fundamentals of Programming - Introduction to Systems Engineering - Logical Thinking - Data Structures - Science, Technology, and Development',
          },
          {
            'period': '2021',
            'school': 'Caldas University',
            'place': 'Villavicencio/Colombia',
            'detail': 'Diploma in Basic Programming Skills - Mision TIC 2022',
          },
        ],
        'eyebrow': 'CV // RESUME',
        'download': 'DOWNLOAD PDF',
        'experience-title': 'EXPERIENCE',
      },
    },
  },
  'es': {
    'kyo-web': {
      'resume': {
        'role-line': 'Ingeniero de Software Senior &#124; Full-Stack (React, Vue, Node.js)',
        'contact': [
          {
            'text': 'Villavicencio/Colombia',
            'href': '',
          },
          {
            'text': '+57 302 253 9479',
            'href': '',
          },
          {
            'text': 'kyonax.corp&#64;gmail.com',
            'href': 'mailto:kyonax.corp{\'@\'}gmail.com',
            'tip': 'Envíame un correo',
          },
          {
            'text': 'linkedin.com/in/kyonax',
            'href': 'https://www.linkedin.com/in/kyonax/',
            'tip': 'Perfil de LinkedIn',
          },
          {
            'text': 'github.com/Kyonax',
            'href': 'https://github.com/Kyonax',
            'tip': 'Perfil de GitHub',
          },
          {
            'text': 'orcid.org/0009-0006-4459-5538',
            'href': 'https://orcid.org/0009-0006-4459-5538',
            'tip': 'ID de Investigador y Colaborador',
          },
          {
            'text': 'kyonax.com',
            'href': 'https://kyonax.com',
            'tip': 'Sitio Personal',
          },
        ],
        'entries': {
          'brightrac': {
            'period': '07/2026 – 10/2026',
            'location': 'Remoto - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'AgileEngine',
                'href': 'https://agileengine.com',
                'tip': 'Partner de ingeniería de software en EE. UU.',
              },
              {
                'name': 'Brightrac',
                'href': 'https://www.brightrac.com',
                'tip': 'Firma de soluciones de pago para el sector público en EE. UU.',
              },
            ],
          },
          'agile-engine': {
            'period': '10/2025 – 05/2026',
            'location': 'Remoto - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'AgileEngine',
                'href': 'https://agileengine.com',
                'tip': 'Partner de ingeniería de software en EE. UU.',
              },
              {
                'name': 'Madison Reed',
                'href': 'https://www.madison-reed.com/',
                'tip': 'Marca de cuidado capilar en EE. UU., ~500k visitas mensuales',
              },
            ],
          },
          'zeronet': {
            'period': '01/2018 – Presente',
            'location': 'Remoto - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Zerønet Labs',
                'href': 'https://github.com/zeronet-labs',
                'tip': 'Estudio Full-Stack e IA',
              },
            ],
          },
          'softtek': {
            'period': '11/2023 – 07/2025',
            'location': 'Remoto - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Softtek',
                'href': 'https://softtek.com',
                'tip': 'Firma de transformación digital en LATAM',
              },
              {
                'name': 'Maritz',
                'href': 'https://www.maritz.com',
                'tip': 'Empresa de experiencia de cliente y empleado en EE. UU.',
              },
            ],
          },
          'cabeza-rota': {
            'period': '10/2020 – 11/2023',
            'location': 'Remoto - Villavicencio/Colombia',
            'orgs': [
              {
                'name': 'Cabeza Rota',
                'href': 'https://cabezarota.co',
                'tip': 'Estudio creativo y de desarrollo web',
              },
            ],
          },
        },
        'summary-title': 'RESUMEN',
        'education-title': 'EDUCACIÓN',
        'tech-label': 'Tecnologías adicionales',
        'signoff': 'Cristian D. Moreno - Hoja de Vida',
        'summary': 'Construyo arquitecturas escalables y de alto rendimiento para e-commerce, SaaS y páginas de producto, implementando un SEO y una accesibilidad adecuados, con 8 años de experiencia en <strong>full-stack</strong> y <strong>diseño UI/UX</strong> que incluye paquetes npm, <strong>design systems</strong> y la integración de <strong>flujos agénticos</strong>, automatización y sistemas de orquestación de IA.',
        'tech': {
          'brightrac': 'Tailwind CSS, shadcn/ui, TanStack Table, Supabase, Better Auth, Resend, React Email, PostHog, Vercel, ESLint',
          'agile-engine': 'JavaScript, HTML5, CSS3, Pug, Stylus, Vue Router, Segment, LiteLLM, A/B Testing, Google Analytics 4 (GA4)',
          'zeronet': 'Nuxt.js, Material UI, Styled Components, Turbopack, Bash, Sentry, Segment',
          'softtek': 'JavaScript, Bash, HTML5, CSS3, Code Splitting, Lazy Loading, Figma, PostCSS, Babel',
          'cabeza-rota': 'Adobe Suite (Photoshop, Illustrator, Premiere Pro, After Effects), Redux, Recoil, Zustand, Context API, GraphQL, Apollo, WebSockets, MongoDB',
        },
        'education': [
          {
            'period': '2018 – 2020',
            'school': 'Universidad de los Llanos',
            'place': 'Villavicencio/Colombia',
            'detail': '<strong>Ingeniería de Sistemas - Asignaturas Relevantes Cursadas:</strong> Fundamentos de Programación - Introducción a la Ingeniería de Sistemas - Pensamiento Lógico - Estructuras de Datos - Ciencia, Tecnología y Desarrollo',
          },
          {
            'period': '2021',
            'school': 'Universidad de Caldas',
            'place': 'Villavicencio/Colombia',
            'detail': 'Diplomado en Habilidades Básicas de Programación - Misión TIC 2022',
          },
        ],
        'eyebrow': 'CV // HOJA DE VIDA',
        'download': 'DESCARGAR PDF',
        'experience-title': 'EXPERIENCIA',
      },
    },
  },
};

export default TRANSLATIONS_RESUME;
