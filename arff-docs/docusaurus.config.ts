import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const algoliaAppId = process.env.ALGOLIA_APP_ID;
const algoliaApiKey = process.env.ALGOLIA_SEARCH_API_KEY;
const algoliaIndexName = process.env.ALGOLIA_INDEX_NAME;
const hasAlgolia = Boolean(algoliaAppId && algoliaApiKey && algoliaIndexName);

const config: Config = {
  title: 'ARFF Knowledge Base',
  tagline: 'The open reference for Aviation Rescue & Firefighting professionals',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: 'https://arffdocs.com',
  baseUrl: '/',

  organizationName: 'arff-nepal',
  projectName: 'arff-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: {
    supabaseUrl: process.env.SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY ?? '',
  },

  presets: [
    [
      'classic',
      {
        docs: {
          id: 'default',
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/arff-nepal/arff-docs/tree/main/',
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'exam-prep',
        path: 'exam-prep',
        routeBasePath: 'exam-prep',
        sidebarPath: './sidebars.exam-prep.ts',
        editUrl: 'https://github.com/arff-nepal/arff-docs/tree/main/',
        breadcrumbs: true,
      },
    ],
    '@docusaurus/plugin-vercel-analytics',
  ],

  themeConfig: {
    image: 'img/arff-social-card.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'wip-announcement',
      content:
        '⚡ ARFF Knowledge Base is in active development — contributions welcome!',
      backgroundColor: '#E8593C',
      textColor: '#1A1A2E',
      isCloseable: true,
    },
    navbar: {
      title: 'ARFF Knowledge Base',
      logo: {
        alt: 'ARFF Knowledge Base Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
          docsPluginId: 'default',
        },
        {
          type: 'docSidebar',
          sidebarId: 'examPrepSidebar',
          position: 'left',
          label: 'Exam Prep',
          docsPluginId: 'exam-prep',
        },
        {
          to: '/docs/glossary',
          position: 'left',
          label: 'Glossary',
          docsPluginId: 'default',
        },
        {
          to: '/contribute',
          position: 'right',
          label: 'Contribute',
        },
        {
          href: 'https://github.com/arff-nepal/arff-docs',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'About',
          items: [
            {
              label: 'The open reference for ARFF professionals',
              to: '/',
            },
            {
              label: 'About',
              to: '/docs/general-knowledge/caan-structure',
            },
            {
              label: 'Contributing',
              to: '/contribute',
            },
            {
              label: 'License (MIT)',
              href: 'https://github.com/arff-nepal/arff-docs/blob/main/LICENSE',
            },
          ],
        },
        {
          title: 'Content',
          items: [
            {
              label: 'ARFF Fundamentals',
              to: '/docs/arff/fire-behaviour',
            },
            {
              label: 'Aircraft Systems',
              to: '/docs/aircraft-systems/fuel-systems',
            },
            {
              label: 'Regulations',
              to: '/docs/regulations/icao-annex-14',
            },
            {
              label: 'Operations',
              to: '/docs/operations/emergency-procedures',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/arff-nepal/arff-docs',
            },
            {
              label: 'Discussions',
              href: 'https://github.com/arff-nepal/arff-docs/discussions',
            },
            {
              label: 'ICAO',
              href: 'https://www.icao.int',
            },
            {
              label: 'CAAN',
              href: 'https://caan.gov.np',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ARFF Knowledge Base. Built by practitioners, for practitioners. Released under the MIT License.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    ...(hasAlgolia
      ? {
          algolia: {
            appId: algoliaAppId!,
            apiKey: algoliaApiKey!,
            indexName: algoliaIndexName!,
            contextualSearch: true,
          },
        }
      : {}),
  } satisfies Preset.ThemeConfig,
};

export default config;
