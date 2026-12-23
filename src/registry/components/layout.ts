import { m } from '../meta';

export default [
  m('resizable-panels', 'Resizable panels', 'Layout', 'Three panels side by side: drag the left and right panels wider or narrower, or collapse them. For inbox and IDE layouts.', { requires: ['icons'], keywords: ['panels', 'split', 'resize', 'sidebar', 'inbox', 'ide', 'layout'] }),
  m('settings-layout', 'Settings layout', 'Layout', 'Settings page frame: vertical section list on the left, SettingsSection rows (title and help on the left, controls on the right).', { keywords: ['preferences', 'account', 'profile', 'sections', 'form'] }),
  m('landing-sections', 'Landing sections', 'Layout', 'Marketing page parts: Hero, LogoStrip, FeatureGrid, StatsStrip, Faq, CtaBanner and SiteFooter. Stack them with a Navbar.', { requires: ['accordion'], wide: true, keywords: ['marketing', 'homepage', 'hero', 'footer', 'features', 'faq', 'cta', 'website'] }),
  m('split-pane', 'Split pane', 'Layout', 'Two resizable panels with a draggable divider. Keyboard resizable. Horizontal or vertical.', { keywords: ['resizable', 'panels', 'divider', 'layout', 'ide', 'master detail'], wide: true }),
  m('sidebar', 'Sidebar', 'Layout', 'Collapsible nav with groups, nested links and badges. Icon rail on desktop, slide-over on mobile.', { deps: ['@radix-ui/react-dialog', '@radix-ui/react-tooltip'], requires: ['dialog', 'tooltip'], keywords: ['nav', 'menu', 'navigation', 'drawer', 'rail'], wide: true }),
  m('floating-shell', 'Floating shell', 'Layout', 'Dashboard frame with a see-through menu floating over a soft backdrop: a sidebar that folds to icons or a top bar, a stretching highlight and a phone drawer.', { deps: [], requires: ['avatar', 'button', 'command', 'dialog', 'icons', 'stretch-nav', 'theme-toggle'], keywords: ['dashboard','floating','sidebar','glass','top nav','layout','frame'], wide: true }),
  m('app-shell', 'App shell', 'Layout', 'Sidebar, topbar and scrolling content area, plus a page header.', { deps: [], requires: ['sidebar'], keywords: ['layout', 'dashboard', 'frame', 'page', 'admin'], wide: true }),
];
