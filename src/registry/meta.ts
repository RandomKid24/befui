/** The groups on the site, in order. Each is also a folder: src/components/ui/<group>, src/examples/<group> and src/registry/components/<group>.ts.
    `picks` are the ones the home page and the components page show first. */
export const GROUPS = {
  Layout: { about: 'Page frames, panels and sidebars that hold everything else.', picks: ['split-pane', 'resizable-panels', 'sidebar', 'settings-layout', 'app-shell'] },
  Navigation: { about: 'Ways to move: tabs, menus, breadcrumbs, steppers, trees.', picks: ['tabs', 'stepper', 'breadcrumb', 'pagination', 'menubar', 'table-of-contents'] },
  Inputs: { about: 'Anything a person types, picks, drags or uploads.', picks: ['date-picker', 'otp-input', 'range-slider', 'tag-input', 'segmented', 'rating'] },
  Overlays: { about: 'Dialogs, menus, tooltips and other things that open on top.', picks: ['popover', 'hover-card', 'tooltip', 'popconfirm', 'dropdown-menu', 'coachmark'] },
  Feedback: { about: 'What the app says back: toasts, alerts, loading and errors.', picks: ['alert', 'banner', 'nps-survey', 'skeleton', 'loader', 'error-state'] },
  Display: { about: 'Small read-only parts: avatars, badges, lists, code, status.', picks: ['timeline', 'activity-feed', 'profile-card', 'code-block', 'status-page', 'empty-state'] },
  Tables: { about: 'Rows and records: data grids, audit logs, permissions, files.', picks: ['data-table', 'audit-log', 'permission-matrix', 'sparkline-table', 'filter-bar', 'leaderboard'] },
  Charts: { about: 'Numbers as pictures, each with a guide on how to read it.', picks: ['line-chart', 'radar-chart', 'gauge', 'bar-list', 'stat-card', 'uptime-bar'] },
  Planning: { about: 'Boards, timelines, trees and approvals for work in progress.', picks: ['hierarchy', 'kanban', 'gantt', 'org-chart', 'approval-flow', 'onboarding-checklist'] },
  Reports: { about: 'Finished documents to read, print or send.', picks: ['sales-report', 'invoice', 'sprint-report', 'test-report', 'expense-report', 'report-card'] },
  Commerce: { about: 'Prices, products, orders and cards.', picks: ['pricing-card', 'product-card', 'order-tracker', 'credit-card', 'order-summary', 'testimonial-card'] },
  Time: { about: 'Calendars, schedules, clocks and time zones.', picks: ['event-calendar', 'analog-clock', 'world-clock', 'week-strip', 'timer', 'relative-time'] },
  AI: { about: 'Chat, prompts, sources, tool calls and token use.', picks: ['prompt-input', 'tool-call', 'thinking', 'model-picker', 'token-meter', 'prompt-suggestions'] },
  Motion: { about: 'Effects and the shared motion behind lists and boards.', picks: ['number-ticker', 'typewriter', 'countdown', 'shimmer-text', 'border-beam', 'tilt-card'] },
} as const;

export type Category = keyof typeof GROUPS;

export interface Meta {
  slug: string;
  name: string;
  description: string;
  category: Category;
  /** npm packages the file imports, besides react, clsx, tailwind-merge and class-variance-authority. */
  deps: string[];
  /** Other befui files this one imports. */
  requires: string[];
  keywords: string[];
  /** Example needs the full page width, so skip the centered dotted frame. */
  wide: boolean;
}

/** One line per component. The scripts read these lines as text, so keep each one on a single line. */
export const m = (
  slug: string,
  name: string,
  category: Category,
  description: string,
  extra: { deps?: string[]; requires?: string[]; keywords?: string[]; wide?: boolean } = {},
): Meta => ({ slug, name, category, description, deps: extra.deps ?? [], requires: extra.requires ?? [], keywords: extra.keywords ?? [], wide: extra.wide ?? false });

/** A page block or a dashboard. */
export interface ScreenMeta {
  slug: string;
  name: string;
  module: string;
  description: string;
}

/** Slugs shown as "New", newest first. Trim this list when a release is no longer recent. */
export const NEW_SLUGS = new Set(['work-screen', 'invoice-entry', 'journal-entry', 'entry-lines', 'stock-count', 'barcode-scan', 'amount-words', 'print-sheet', 'floating-stage', 'annotated-figure', 'seat-map', 'editable-grid', 'csv-import', 'shift-roster', 'histogram-range', 'qr-code', 'tree-select', 'hierarchy', 'report-view', 'update-progress', 'lab-report', 'report-card', 'sprint-report', 'inspection-report', 'audit-report', 'test-report', 'timesheet-report', 'feedback-report', 'performance-review', 'payroll-summary', 'expense-report', 'project-status-report', 'incident-report', 'balance-sheet', 'sales-report', 'income-statement', 'attendance-report', 'stock-report', 'markdown', 'log-viewer', 'kv-editor', 'nps-survey', 'shortcut-recorder', 'duration-input', 'cron-builder', 'json-tree', 'feature-flag-table', 'token-usage-chart', 'org-switcher', 'year-heatmap', 'timezone-picker', 'autosize-textarea', 'transfer-list', 'cascader', 'file-tree', 'parallel-coordinates', 'network-graph', 'swimlane-timeline', 'bar-race', 'agent-trace', 'citation-popover', 'message-feedback', 'eval-table', 'artifact-panel', 'api-key-manager', 'webhook-log', 'team-invite', 'status-page', 'usage-meter']);
