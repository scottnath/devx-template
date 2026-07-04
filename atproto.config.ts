import type { AtprotoSyncConfig } from '@scottnath/devx/atproto';

export default {
  siteUrl: 'https://scottnath.github.io/devx-template',
  identifier: process.env.ATP_IDENTIFIER,
  contentDir: 'src/content/blog',
  postPathPrefix: '/blog',
  publication: {
    name: 'devx-template',
    description: 'ATProto publishing demo for devx-template',
    // Square icon shown in Bluesky's Standard.site preview. Swap in a >=256x256
    // raster (PNG/JPEG) for the best result; the demo reuses the site favicon.
    iconPath: 'public/favicon.svg',
    // Palette apps use to render your content (hex or { r, g, b }).
    theme: {
      accent: '#1185fe',
      background: '#ffffff',
      foreground: '#000000',
      accentForeground: '#ffffff',
    },
  },
  statePath: 'atproto-state.json',
  syndicationPath: 'atproto-syndication.json',
  wellKnownDir: 'public/.well-known',
} satisfies AtprotoSyncConfig;
