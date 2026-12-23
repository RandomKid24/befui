import { m } from '../meta';

export default [
  m('popconfirm', 'Popconfirm', 'Overlays', 'A small are-you-sure bubble anchored to the button that was pressed. Lighter than an alert dialog.', { deps: ['@radix-ui/react-popover'], requires: ['button', 'popover'], keywords: ['confirm', 'delete', 'popover', 'dialog'] }),
  m('coachmark', 'Coachmark', 'Overlays', 'A single new-feature hint pinned to one element with a Got it button. Lighter than a tour; can remember it was dismissed.', { deps: ['@radix-ui/react-popover'], requires: ['button'], keywords: ['hint', 'onboarding', 'tooltip', 'new feature', 'spotlight', 'tour'] }),
  m('alert-dialog', 'Alert dialog', 'Overlays', 'Confirm before something destructive. Cancel and confirm, controlled by you.', { deps: [], requires: ['icons', 'button', 'dialog'], keywords: ['confirm', 'delete', 'are you sure', 'modal'] }),
  m('image-viewer', 'Image viewer', 'Overlays', 'Lightbox with arrows, click to zoom and keyboard control.', { deps: ['@radix-ui/react-dialog'], requires: ['icons'], keywords: ['gallery', 'lightbox', 'photo', 'zoom', 'preview'] }),
  m('drawer', 'Drawer', 'Overlays', 'Panel that slides in from any edge and follows your finger: drag the grip to dismiss. Bottom drawers can rest half open (snap points) and be pulled to full height.', { deps: ['@radix-ui/react-dialog'], keywords: ['drawer', 'sheet', 'slide over', 'side panel', 'snap points', 'mobile', 'modal', 'bottom sheet'] }),
  m('bottom-sheet', 'Bottom sheet', 'Overlays', 'Sheet that rises from the bottom, with a drag handle to dismiss. Radix Dialog underneath.', { deps: ['@radix-ui/react-dialog'], keywords: ['mobile', 'drawer', 'modal', 'action sheet', 'picker'] }),
  m('shortcuts-dialog', 'Shortcuts dialog', 'Overlays', 'Keyboard cheat sheet that opens on ? and shows grouped shortcuts as keycaps.', { requires: ['dialog', 'kbd'], keywords: ['help', 'hotkeys', 'keyboard', 'cheat sheet', 'accessibility'] }),
  m('dialog', 'Dialog and Sheet', 'Overlays', 'Centered modal and edge-docked sheet on Radix Dialog.', { deps: ['@radix-ui/react-dialog'], keywords: ['modal', 'drawer', 'popup'] }),
  m('dropdown-menu', 'Dropdown menu', 'Overlays', 'Action menu with checkbox items, shortcuts and destructive items.', { deps: ['@radix-ui/react-dropdown-menu'], keywords: ['menu', 'actions', 'context'] }),
  m('popover', 'Popover', 'Overlays', 'Floating panel anchored to a trigger.', { deps: ['@radix-ui/react-popover'], keywords: ['floating', 'quick'] }),
  m('tour', 'Tour', 'Overlays', 'Spotlight a part of the page and step through it with a card, for product walkthroughs.', { requires: ['button', 'popover'], keywords: ['walkthrough', 'onboarding', 'coachmark', 'guide', 'spotlight', 'intro'] }),
  m('hover-card', 'Hover card', 'Overlays', 'Rich preview that opens when you hover or focus a link, for profiles and references.', { deps: ['@radix-ui/react-hover-card'], keywords: ['preview', 'mention', 'profile', 'peek'] }),
  m('context-menu', 'Context menu', 'Overlays', 'Right-click menu with items, shortcuts, checkbox items, labels and nested submenus.', { deps: ['@radix-ui/react-context-menu'], keywords: ['right click', 'menu', 'actions', 'popup'] }),
  m('tooltip', 'Tooltip', 'Overlays', 'Hint on hover and focus. Optional title, keyboard shortcut, light style and arrow, plus an (i) InfoTip and a TruncatedText that only shows a tooltip when cut off.', { deps: ['@radix-ui/react-tooltip'], requires: ['icons', 'kbd'], keywords: ['hint', 'hover', 'info', 'help', 'truncate', 'shortcut'] }),
  m('command', 'Command palette', 'Overlays', 'Searchable palette on cmdk. Bind it to Ctrl or Cmd K.', { deps: ['cmdk', '@radix-ui/react-dialog'], keywords: ['search', 'spotlight', 'cmdk'] }),
];
