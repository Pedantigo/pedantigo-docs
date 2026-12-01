import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Docusaurus puts a zero-width "Direct link to ..." anchor after every h2-h6 heading, and React
// leaves <!-- --> separator comments in the markup. Both survive the HTML-to-Markdown conversion
// that builds llms-full.txt and the per-page .md files (the llms.txt index only holds titles and
// descriptions), so they are dropped from the HTML tree before that conversion runs (plugin
// option content.beforeDefaultRehypePlugins).
const stripDocusaurusArtifacts = () => (tree: any) => {
  const prune = (node: any) => {
    if (!node.children) return;
    node.children = node.children.filter((child: any) => {
      if (child.type === 'comment') return false;
      if (child.type === 'element' && child.tagName === 'a') {
        const classes = child.properties?.className;
        const list = Array.isArray(classes) ? classes : [classes];
        if (list.includes('hash-link')) return false;
      }
      return true;
    });
    node.children.forEach(prune);
  };
  prune(tree);
};

// The plugin rewrites an internal link to a route registered with a trailing slash
// (/docs/plugins/) into "/docs/plugins/.md", but the page's markdown file is
// "/docs/plugins.md". This remark plugin runs on the Markdown tree after the links
// were rewritten (content.remarkPlugins) and drops the stray slash before ".md".
const fixTrailingSlashMdLinks = () => (tree: any) => {
  const fix = (node: any) => {
    if (node.type === 'link' && typeof node.url === 'string') {
      node.url = node.url.replace(/\/\.md(?=$|[?#])/, '.md');
    }
    (node.children ?? []).forEach(fix);
  };
  fix(tree);
};

const config: Config = {
  title: 'Pedantigo',
  tagline: 'Pydantic-inspired validation for Go',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Production URL
  url: 'https://pedantigo.dev',
  baseUrl: '/',

  // GitHub pages deployment config
  organizationName: 'Pedantigo',
  projectName: 'pedantigo',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'pedantigo/docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Pedantigo/pedantigo/edit/main/docs/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/Pedantigo/pedantigo-docs/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        // Site metadata for llms.txt header
        siteTitle: 'Pedantigo',
        siteDescription:
          'Pydantic-inspired validation library for Go with JSON Schema generation, streaming support, and zero dependencies beyond stdlib.',

        // Categorization depth: 2 = /docs/concepts/* → "concepts" category
        depth: 2,

        // Include descriptions in llms.txt links
        enableDescriptions: true,

        // Content configuration
        content: {
          enableMarkdownFiles: true,
          enableLlmsFullTxt: true,
          // Absolute links (https://pedantigo.dev/...), so the files stay correct when copied
          // or pasted somewhere else, as llms-full.txt is.
          relativePaths: false,
          includeDocs: true,
          includeVersionedDocs: false,
          // The blog is not part of the llms files: its 2024 post uses the v1 API.
          includeBlog: false,
          includePages: false,
          includeGeneratedIndex: true,
          rehypeProcessTables: true,
          remarkGfm: true,
          excludeRoutes: ['/docs/category/**'],
          beforeDefaultRehypePlugins: [stripDocusaurusArtifacts],
          remarkPlugins: [fixTrailingSlashMdLinks],
        },

        // Category ordering - getting started first
        includeOrder: [
          '/docs/intro',
          '/docs/getting-started/**',
          '/docs/concepts/**',
          '/docs/constraints/**',
          '/docs/api/**',
          '/docs/advanced/**',
          '/docs/examples/**',
          '/docs/migration/**',
        ],

        // External links to include
        optionalLinks: [
          {
            title: 'GitHub Repository',
            url: 'https://github.com/Pedantigo/pedantigo',
            description: 'Source code and issue tracker',
          },
          {
            title: 'Go Package Reference',
            url: 'https://pkg.go.dev/github.com/Pedantigo/pedantigo/v2/validator',
            description: 'Official Go documentation',
          },
          {
            title: 'Benchmarks',
            url: 'https://pedantigo.dev/docs/benchmarks',
            description: 'Performance comparison with alternatives',
          },
        ],

        runOnPostBuild: true,
        onRouteError: 'warn',
        logLevel: 1,
      },
    ],
  ],

  themeConfig: {
    // Social card image
    image: 'img/social-card.png',

    // Color mode settings
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // Navbar configuration
    navbar: {
      logo: {
        alt: 'Pedantigo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          to: '/docs/benchmarks',
          label: 'Benchmarks',
          position: 'left',
        },
        {
          type: 'docsVersionDropdown',
          position: 'left',
        },
        {
          href: 'https://pkg.go.dev/github.com/Pedantigo/pedantigo',
          label: 'Go Reference',
          position: 'right',
        },
        {
          href: 'https://github.com/Pedantigo/pedantigo',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    // Footer configuration
    footer: {
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/',
            },
            {
              label: 'Go Reference',
              href: 'https://pkg.go.dev/github.com/Pedantigo/pedantigo',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Pedantigo/pedantigo',
            },
            {
              label: 'Issues',
              href: 'https://github.com/Pedantigo/pedantigo/issues',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/Pedantigo/pedantigo',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Pedantigo. Built with ❤️ by <a href="https://smritea.ai" target="_blank" rel="noopener noreferrer">smritea.ai</a>`,
    },

    // Syntax highlighting
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['go', 'bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
