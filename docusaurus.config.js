// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const GITHUB_USER = 'annandajacobs';
const REPO = 'docs-gtur';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'GTur',
  tagline: 'Documentação técnica e guia do usuário do sistema de turismo de Maceió',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: `https://${GITHUB_USER}.github.io`,
  baseUrl: `/${REPO}/`,
  organizationName: GITHUB_USER,
  projectName: REPO,
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `https://github.com/${GITHUB_USER}/${REPO}/tree/main/`,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: `https://github.com/${GITHUB_USER}/${REPO}/tree/main/`,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/gtur-social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'GTur',
        logo: {
          alt: 'Logo do GTur',
          src: 'img/logo-gtur.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/blog', label: 'Novidades', position: 'left'},
          {to: '/sobre', label: 'Sobre', position: 'left'},
          {
            href: `https://github.com/${GITHUB_USER}/${REPO}`,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Visão geral', to: '/docs/intro'},
              {label: 'Guia do Usuário', to: '/docs/category/guia-do-usuario'},
              {label: 'Arquitetura', to: '/docs/category/arquitetura'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'Novidades', to: '/blog'},
              {label: 'Sobre', to: '/sobre'},
              {
                label: 'GitHub',
                href: `https://github.com/${GITHUB_USER}/${REPO}`,
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Annanda Lopes Jacobs — IFAL. Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'powershell', 'json', 'python', 'ini'],
      },
    }),
};

export default config;
