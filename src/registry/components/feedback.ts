import { m } from '../meta';

export default [
  m('chart-skeleton', 'Chart skeleton', 'Feedback', 'Loading placeholder shaped like a bar, line, pie chart or table so the page does not jump when data arrives.', { requires: ['skeleton'], keywords: ['loading', 'placeholder', 'chart', 'shimmer'] }),
  m('update-progress', 'Update progress', 'Feedback', 'App updater card: app and target version, large monospace percent, status line, segmented bar and a fetch, apply, reopen step row, with a Hide button.', { keywords: ['update', 'updater', 'download', 'progress', 'install', 'release', 'version', 'steps'] }),
  m('nps-survey', 'NPS survey', 'Feedback', 'The 0 to 10 recommend question with a follow-up that changes for detractors, passives and promoters. Arrow keys move the score.', { requires: ['button', 'icons'], keywords: ['nps', 'survey', 'feedback', 'net promoter', 'csat', 'rating', 'score'] }),
  m('banner', 'Banner', 'Feedback', 'Announcement bar that collapses smoothly when dismissed.', { deps: [], keywords: ['announcement', 'promo', 'notice'] }),
  m('notification-center', 'Notification center', 'Feedback', 'Bell with an unread count and a popover list. Click marks read, Mark all read clears it.', { requires: ['icons', 'button', 'popover'], keywords: ['bell', 'inbox', 'alerts', 'unread', 'notifications'] }),
  m('cookie-consent', 'Cookie consent', 'Feedback', 'Bottom-left consent card that remembers Accept or Decline.', { requires: ['button'], keywords: ['gdpr', 'privacy', 'banner', 'cookies'] }),
  m('error-state', 'Error state', 'Feedback', 'Full-section error or not found screen with a code or icon, explanation and retry actions.', { requires: ['icons'], keywords: ['404', '500', 'failed', 'offline', 'not found', 'empty'] }),
  m('pull-to-refresh', 'Pull to refresh', 'Feedback', 'Scroll area you pull down from the top to refresh, with a spinner until your promise settles.', { requires: ['icons'], keywords: ['mobile', 'reload', 'gesture', 'refresh', 'feed'] }),
  m('alert', 'Alert', 'Feedback', 'Inline message in info, success, warning and danger.', { deps: [], keywords: ['banner', 'notice', 'message'] }),
  m('toast', 'Toast', 'Feedback', 'Call toast.success() from anywhere. No provider needed.', { deps: [], keywords: ['notification', 'snackbar'] }),
  m('skeleton', 'Skeleton', 'Feedback', 'Shimmering placeholder for content that is loading.', { keywords: ['loading', 'placeholder'] }),
  m('loader', 'Loader', 'Feedback', 'Six loading animations (ring, dots, bars, pulse, orbit, dual), an indeterminate or determinate bar loader, and a loading overlay.', { keywords: ['loading', 'spinner', 'wait', 'busy', 'progress', 'overlay', 'bar'] }),
  m('spinner', 'Spinner', 'Feedback', 'Tiny CSS spinner that inherits text color.', { keywords: ['loading', 'wait'] }),
];
