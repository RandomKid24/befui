# Components

Every befui component and block. **338 React components**, **332 with an HTML tag** (`<bef-*>`), **130 Flutter widgets**, and **76 page blocks**.
(Generated from the registry by `npm run registry:build`. Do not edit by hand.)

Install a React component with `npx github:RandomKid24/befui add <name>`, the Flutter version with `npx github:RandomKid24/befui add <name> --flutter`.

## Layout (13, 0 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `app-shell` | Sidebar, topbar and scrolling content area, plus a page header. | ✓ |  |
| `cutout-shell` | An app frame where the page is cut out of a dark frame. The menu item you are on is part of the page and slides along when you switch, and the top corner makes room for your buttons. The menu folds, and on a phone it becomes a bar under the page. The same cut works on the corner of any card. |  |  |
| `floating-shell` | Dashboard frame with a see-through menu floating over a soft backdrop: a sidebar that folds to icons or a top bar, a stretching highlight and a phone drawer. | ✓ |  |
| `floating-stage` | A scene that fills the frame, such as a map or a floor plan, with panels that float over it. Drag a panel by its header or move it with the arrow keys; it stays inside and comes to the front. On a phone the panels stack under the scene. | ✓ |  |
| `horizon-shell` | An app frame without a sidebar. The top is one coloured scene, such as a chart, with the bar floating in it. The page slides up over it, and the figure that matters moves into the bar. Menu items with pages unfold the bar itself. On a phone the menu is at the bottom. |  |  |
| `landing-sections` | Marketing page parts: Hero, LogoStrip, FeatureGrid, StatsStrip, Faq, CtaBanner and SiteFooter. Stack them with a Navbar. | ✓ |  |
| `resizable-panels` | Three panels side by side: drag the left and right panels wider or narrower, or collapse them. For inbox and IDE layouts. | ✓ |  |
| `settings-layout` | Settings page frame: vertical section list on the left, SettingsSection rows (title and help on the left, controls on the right). | ✓ |  |
| `sidebar` | Collapsible nav with groups, nested links and badges. Icon rail on desktop, slide-over on mobile. | ✓ |  |
| `split-pane` | Two resizable panels with a draggable divider. Keyboard resizable. Horizontal or vertical. | ✓ |  |
| `tabs-shell` | An app frame for people with many records open. Each page is a tab that belongs to the sheet under it. Drag a tab onto the page and two pages stand side by side, with one tab for both. Pages keep what was typed in them, and you get the open tabs to save. |  |  |
| `widget-board` | A dashboard people arrange themselves: drag cards to a new place, pull a corner to resize, remove them, and add more from a tray that shows each widget live and small. Works with the arrow keys, and gives you the layout to save. |  |  |
| `work-screen` | The frame behind the daily work dashboards: a few figures, each with a chart, a plain sentence and its rows, and beside them what waits for a decision. You pass figures and rows; it filters, sorts, searches, exports and opens a row. | ✓ |  |

## Navigation (22, 8 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `bottom-nav` | Mobile tab bar with icons, labels, an active pill and count badges. | ✓ | ✓ |
| `breadcrumb` | Trail of parent pages. | ✓ |  |
| `dock` | Icons that grow toward the pointer, like the macOS dock. | ✓ |  |
| `file-tree` | Folder and file tree like an editor sidebar: folders first, file-type icons, open and close, arrow-key navigation, full path on select. | ✓ |  |
| `menubar` | Desktop-app style bar of menus (File, Edit, View) with shortcuts and checkable items. | ✓ |  |
| `navbar` | Top bar with brand, links and actions that folds into a menu on small screens. | ✓ | ✓ |
| `navigation-menu` | Desktop top-bar menu whose items open mega-menu panels, with keyboard and focus handled. | ✓ |  |
| `onboarding-carousel` | Mobile first-run intro with swipeable slides, dots, Skip and a final Get started button. | ✓ | ✓ |
| `org-switcher` | The workspace dropdown at the top of a sidebar: current workspace and plan, a menu to switch, and a Create workspace row. | ✓ |  |
| `pagination` | Page buttons with ellipsis for long ranges. | ✓ | ✓ |
| `scroll-progress` | Thin bar that fills as you scroll the page or a container. | ✓ |  |
| `sidebar-docs` | Navigation for docs and help sites: section titles, links, nested pages on a guide line, a bar on the current page and small New or Beta tags. | ✓ |  |
| `sidebar-rail` | Narrow icon-only column for apps with a few big areas. Labels in a tooltip, an active bar, unread badges and a footer slot for the user. | ✓ |  |
| `sidebar-settings` | Plain text menu beside a settings page: group headings, one line per page, current page filled, and a red danger item. | ✓ |  |
| `sidebar-split` | An icon rail that picks the area and a wider panel listing the pages of that area with counts. For apps with many pages under a few areas. | ✓ |  |
| `sidebar-workspace` | The everyday app sidebar: workspace switcher on top, search button, collapsible groups with counts, and the user with settings at the bottom. | ✓ |  |
| `stepper` | Horizontal steps for multi-step forms and onboarding. | ✓ | ✓ |
| `stretch-nav` | A row of views with one highlight that stretches from the old item to the new one: the front edge leaves first and the back edge catches up. | ✓ |  |
| `table-of-contents` | On this page list that highlights the section currently in view. | ✓ |  |
| `tabs` | Underline or pill tabs on Radix Tabs. | ✓ | ✓ |
| `tree-view` | Nested expandable list with animated open and close. | ✓ | ✓ |
| `user-menu` | Avatar button for the topbar that opens a menu with name, email, your links and Sign out. | ✓ | ✓ |

## Inputs (63, 37 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `api-key-manager` | List, create and revoke API keys. A new key shows once with Show and Copy; stored keys show only their start. Revoke asks first. | ✓ |  |
| `autocomplete` | Text input that suggests as you type, from a fixed list or an async search (address, place). Keyboard friendly. | ✓ |  |
| `autosize-textarea` | A textarea that grows with the text up to a set number of lines, then scrolls, with an optional live character counter. | ✓ |  |
| `avatar-upload` | Click-to-change profile picture with instant preview, size and type checks, and a Remove link. | ✓ |  |
| `barcode-scan` | One field for a hand scanner, the camera or typing. The scanner is heard anywhere on the page, a known code shows its name and an unknown one says so. Comes with a useBarcodeScanner hook. | ✓ |  |
| `button` | Thirteen variants from plain to glow, shine and 3D press, pill shape, five sizes, loading state, and asChild for links. | ✓ | ✓ |
| `button-group` | Buttons joined into one row or column with shared borders and rounded outer corners. | ✓ | ✓ |
| `calendar` | Month grid for one day or a range. Arrow keys, Page Up/Down, Home and End work. | ✓ | ✓ |
| `cascader` | A select with a column per level for nested choices like country, state, city. Keyboard friendly; gives the full path. | ✓ |  |
| `checkbox` | Checked, unchecked and indeterminate. Works for select-all rows. | ✓ | ✓ |
| `chip` | Toggleable filter chips, single or multi select. | ✓ | ✓ |
| `color-picker` | Swatches, hex field and the native picker. Always returns a six-digit hex. | ✓ | ✓ |
| `combobox` | Searchable select, single or multiple, with descriptions under each option. | ✓ |  |
| `copy-button` | Copies text and morphs to a check. | ✓ | ✓ |
| `csv-import` | Brings a spreadsheet in: drop or paste a file, match its columns to your fields, then fix the wrong rows in place. Nothing is uploaded, and you get clean rows. | ✓ | ✓ |
| `currency-input` | Money field that groups digits as you type (1,25,000) and hands you a plain number. | ✓ | ✓ |
| `date-picker` | Date and date range fields that open a calendar. The range picker has optional quick presets (Last 7 days, This month...) and a day count. Closes on pick. | ✓ | ✓ |
| `datetime-picker` | One field for a day and a time: calendar on top, time picker below. | ✓ | ✓ |
| `dropzone` | Drag and drop file area with size check and removable file list. | ✓ |  |
| `duration-input` | Type lengths of time the way people say them (1h 30m, 90m, 2d) and get seconds back, with min and max messages. Tidies the text on blur. | ✓ |  |
| `fab` | Round primary action, extended with a label, or a speed dial that fans out actions. | ✓ | ✓ |
| `file-uploader` | Multi-file drop area with a progress bar per file, cancel, retry and a concurrency limit. You supply the upload function. | ✓ |  |
| `filter-builder` | Field, operator and value rows that all must match, like the Notion or Linear filter, with a helper to filter an array. | ✓ |  |
| `form-wizard` | A form split into steps: stepper on top, one step at a time, Back and Next with per-step validation. | ✓ |  |
| `gradient-picker` | Edit a linear gradient: colours, positions, angle, two to five stops, live preview and CSS to copy. | ✓ |  |
| `histogram-range` | A range filter that shows what it will hide: bars of how many items sit at each value, a two-handle slider under them, exact number boxes and a live count. | ✓ | ✓ |
| `image-upload` | Thumbnail grid with remove buttons, a cover label and a drop tile. Limits count, type and size. | ✓ |  |
| `inline-edit` | Text that becomes a field on click. Enter saves, Escape cancels. | ✓ | ✓ |
| `input` | Text input and textarea with icon, trailing slot, and invalid state. | ✓ | ✓ |
| `input-group` | One field with text, icons or buttons attached at the start or end, like https:// or .com. | ✓ | ✓ |
| `kv-editor` | Environment variables or headers as key and value rows: values hidden until shown, duplicate keys flagged, and paste a .env file to fill many rows. | ✓ |  |
| `label` | Label with required marker, plus Field for label, control and hint or error. | ✓ | ✓ |
| `login-pass` | A full sign-in screen with an entry pass that fills in from the email and gets stamped. Domain typo hint, Caps Lock warning, loading, refused and signed-in states. | ✓ |  |
| `mention-input` | Textarea that suggests people when you type @. Arrow keys and Enter pick. | ✓ |  |
| `notification-preferences` | Grid of events by channel (email, push, SMS, in-app) with a switch per cell and a switch per channel. | ✓ | ✓ |
| `number-stepper` | Number field with plus and minus buttons and arrow keys. | ✓ | ✓ |
| `otp-input` | Code boxes with paste, backspace, arrow keys and autofill. Digits land as you type, ripple while the code is checked, turn green on success and shake on error. | ✓ | ✓ |
| `paint-grid` | A weekly plan you paint by dragging: opening hours, heating or on-call cover. Pick a level, drag across the cells, or use arrows and Space. | ✓ |  |
| `password-input` | Show and hide toggle with an optional strength meter. | ✓ | ✓ |
| `phone-input` | Phone field with a country picker. Groups digits as you type and hands back the E.164 number and whether it is complete. | ✓ | ✓ |
| `radio-group` | Native radios as selectable cards with descriptions. | ✓ | ✓ |
| `range-slider` | Slider with two handles for a range such as a price from 20 to 80. Drag or use the arrow keys; handles never cross. | ✓ |  |
| `rating` | Star rating with hover preview. Read-only when no handler is given. | ✓ | ✓ |
| `rich-text-editor` | Small editor with bold, italic, underline, heading, lists, quote and link. Value is HTML. Built on contentEditable, no dependency. | ✓ |  |
| `schema-form` | Build a form from a description: text, email, number, date, select, textarea and checkbox fields, validation, and optional multi-step wizard with a stepper. | ✓ |  |
| `search-bar` | Search field with live results, highlighted matches, recent searches and full keyboard control. | ✓ | ✓ |
| `search-input` | Search field with a clear button, Escape to clear and a slash shortcut to focus. | ✓ | ✓ |
| `seat-map` | Pick seats on a plan of rows, aisles and price zones. Taken and held seats, wheelchair spaces, arrow keys, a limit that explains itself, and a finder for seats side by side. | ✓ | ✓ |
| `segmented` | Pick one of a few views or ranges. Smaller than tabs. | ✓ | ✓ |
| `select` | Styled dropdown with groups, built on Radix Select. | ✓ | ✓ |
| `shortcut-recorder` | A field that records a keyboard shortcut as keycaps: press the keys, Esc cancels, Backspace clears. Saved as Mod+Shift+K so it works on Mac and Windows. | ✓ |  |
| `signature-field` | A signature box that lets people draw it or type their name in a script font. Both give one PNG data URL. | ✓ |  |
| `signature-pad` | Draw-your-signature canvas for mouse, touch and pen. Sharp on retina screens, exports a PNG. | ✓ | ✓ |
| `slider` | Native range input with a filled track and floating value bubble. | ✓ | ✓ |
| `split-button` | A button with a menu of related actions attached: the main part runs the usual action, the arrow opens the others. | ✓ |  |
| `switch` | On/off toggle for settings that apply immediately. | ✓ | ✓ |
| `tag-input` | Type and press Enter to add chips. Backspace removes the last. | ✓ | ✓ |
| `team-invite` | Invite people by email: type or paste a list, each address becomes a chip, bad ones are flagged, one role for all, then Send. | ✓ |  |
| `theme-toggle` | Icon button that flips light and dark mode with a circular reveal and remembers the choice. Also exports a useTheme hook. | ✓ | ✓ |
| `toggle` | Two-state button for favourite, bold or mute. Announces its state to screen readers. | ✓ | ✓ |
| `toggle-group` | A row of toggles where one or several can be pressed, for formatting toolbars. | ✓ | ✓ |
| `transfer-list` | Two lists with arrows between them: tick items and move them across, each side with search and select all. For roles, columns or members. | ✓ |  |
| `tree-select` | Form field that picks from a tree: one department, or many with tick boxes where a parent ticks everything under it. With search and form support. | ✓ | ✓ |

## Overlays (15, 7 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `alert-dialog` | Confirm before something destructive. Cancel and confirm, controlled by you. | ✓ | ✓ |
| `bottom-sheet` | Sheet that rises from the bottom, with a drag handle to dismiss. Radix Dialog underneath. | ✓ | ✓ |
| `coachmark` | A single new-feature hint pinned to one element with a Got it button. Lighter than a tour; can remember it was dismissed. | ✓ |  |
| `command` | Searchable palette on cmdk. Bind it to Ctrl or Cmd K. | ✓ |  |
| `context-menu` | Right-click menu with items, shortcuts, checkbox items, labels and nested submenus. | ✓ |  |
| `dialog` | Centered modal and edge-docked sheet on Radix Dialog. | ✓ | ✓ |
| `drawer` | Panel that slides in from any edge and follows your finger: drag the grip to dismiss. Bottom drawers can rest half open (snap points) and be pulled to full height. | ✓ |  |
| `dropdown-menu` | Action menu with checkbox items, shortcuts and destructive items. | ✓ | ✓ |
| `hover-card` | Rich preview that opens when you hover or focus a link, for profiles and references. | ✓ |  |
| `image-viewer` | Lightbox with arrows, click to zoom and keyboard control. | ✓ | ✓ |
| `popconfirm` | A small are-you-sure bubble anchored to the button that was pressed. Lighter than an alert dialog. | ✓ |  |
| `popover` | Floating panel anchored to a trigger. | ✓ | ✓ |
| `shortcuts-dialog` | Keyboard cheat sheet that opens on ? and shows grouped shortcuts as keycaps. | ✓ |  |
| `tooltip` | Hint on hover and focus. Optional title, keyboard shortcut, light style and arrow, plus an (i) InfoTip and a TruncatedText that only shows a tooltip when cut off. | ✓ | ✓ |
| `tour` | Spotlight a part of the page and step through it with a card, for product walkthroughs. | ✓ |  |

## Feedback (13, 9 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `alert` | Inline message in info, success, warning and danger. | ✓ | ✓ |
| `banner` | Announcement bar that collapses smoothly when dismissed. | ✓ | ✓ |
| `chart-skeleton` | Loading placeholder shaped like a bar, line, pie chart or table so the page does not jump when data arrives. | ✓ |  |
| `cookie-consent` | Bottom-left consent card that remembers Accept or Decline. | ✓ |  |
| `error-state` | Full-section error or not found screen with a code or icon, explanation and retry actions. | ✓ | ✓ |
| `loader` | Six loading animations (ring, dots, bars, pulse, orbit, dual), an indeterminate or determinate bar loader, and a loading overlay. | ✓ | ✓ |
| `notification-center` | Bell with an unread count and a popover list. Click marks read, Mark all read clears it. | ✓ | ✓ |
| `nps-survey` | The 0 to 10 recommend question with a follow-up that changes for detractors, passives and promoters. Arrow keys move the score. | ✓ |  |
| `pull-to-refresh` | Scroll area you pull down from the top to refresh, with a spinner until your promise settles. | ✓ | ✓ |
| `skeleton` | Shimmering placeholder for content that is loading. | ✓ | ✓ |
| `spinner` | Tiny CSS spinner that inherits text color. | ✓ | ✓ |
| `toast` | Call toast.success() from anywhere. No provider needed. | ✓ | ✓ |
| `update-progress` | App updater card: app and target version, large monospace percent, status line, segmented bar and a fetch, apply, reopen step row, with a Hide button. | ✓ |  |

## Display (35, 19 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `accordion` | Collapsible sections with a smooth height animation. Single or multiple open. | ✓ | ✓ |
| `activity-feed` | Who did what and when, grouped under Today and Yesterday, with live relative times and an optional quoted detail. | ✓ | ✓ |
| `amount-words` | Writes an amount out for a bill or a cheque: lakh and crore, or million and billion, in any currency. Use amountInWords for the text alone. | ✓ |  |
| `annotated-figure` | A drawing or photo with its parts named. Labels stand beside it, joined by thin lines, and never overlap; pick one to select the part. In a narrow space they become numbered pins and a list. | ✓ | ✓ |
| `avatar` | Image with initials fallback in a stable color. Five sizes, circle or square, presence dot (online, away, busy, offline), a stacked group with hover names, and UserInfo for avatar plus name and subtitle. | ✓ | ✓ |
| `badge` | Status pill with semantic colors and an optional dot. | ✓ | ✓ |
| `brand-icons` | Logos of popular services as single-colour SVGs that follow the text colour, for sign-in buttons and integration lists. | ✓ |  |
| `card` | Bordered surface with header, content and footer parts. | ✓ | ✓ |
| `carousel` | Scroll-snap slides with arrows and animated dots. | ✓ | ✓ |
| `changelog` | Release notes: version and date on the left, tagged New, Improved, Fixed or Removed changes on the right. | ✓ |  |
| `chat` | Message bubbles with avatars, timestamps, a typing indicator and a composer. Enter sends. | ✓ | ✓ |
| `code-block` | Code with a title, optional line numbers and a copy button. No highlighter dependency. | ✓ | ✓ |
| `collapsible` | One section that opens with a smooth height animation. | ✓ | ✓ |
| `comment-thread` | Nested comments with inline reply boxes, three levels deep. | ✓ | ✓ |
| `compare` | Before and after slider. Drag or use arrow keys. | ✓ |  |
| `description-list` | Label and value pairs for a details panel, in one to three columns, optionally with dividers. | ✓ | ✓ |
| `diff-viewer` | Before and after text as a unified diff: red removed lines, green added lines, line numbers, and unchanged stretches folded. | ✓ |  |
| `empty-state` | Dashed placeholder with icon, text and an action. | ✓ | ✓ |
| `format` | formatCurrency, formatCompact, formatPercent, formatBytes, formatDuration and a signed Currency component. Indian rupees by default. | ✓ |  |
| `icons` | Every befui icon as a React component, drawn on one grid. They follow the text colour and size, and can redraw on hover. |  |  |
| `image-gallery` | Masonry grid of images of different heights with a hover zoom and caption. onSelect gives the index. | ✓ |  |
| `kbd` | Keyboard key hint. | ✓ |  |
| `markdown` | Renders Markdown text as styled elements with no HTML injection: headings, bold, italic, code, code blocks, lists, quotes and safe links. For AI answers and notes. | ✓ |  |
| `media-player` | Video or audio player with themed controls: play, seek, time, mute and fullscreen. | ✓ |  |
| `profile-card` | Person card with banner, avatar, role, stats and an actions slot. | ✓ | ✓ |
| `qr-code` | A QR code the component draws itself, with no library or service. Four strengths of error correction, room for a mark in the middle, and always dark on white so scanners can read it. | ✓ | ✓ |
| `separator` | Horizontal or vertical divider. | ✓ | ✓ |
| `smart-home-tiles` | Devices filtered by room, each with a switch and an optional level slider. Offline devices are locked. | ✓ |  |
| `status-dot` | Small status light with an optional pulse and label. | ✓ | ✓ |
| `status-page` | A public status page: an all-systems banner worked out from each service, 90-day uptime bars and incident history with updates. | ✓ |  |
| `swipe-actions` | List row you swipe left to reveal action buttons. Touch, mouse drag and keyboard. | ✓ | ✓ |
| `tag-manager` | Create, rename, recolor and delete labels, with usage counts. | ✓ |  |
| `terminal` | Dark terminal window with prompt lines and output. Optional typing animation. | ✓ |  |
| `timeline` | Vertical activity feed with tone-colored markers. | ✓ | ✓ |
| `version-log` | Animated version history: the rail draws and dots pop as releases scroll in, entries slide in one by one, releases fold open, with a version jump strip and a kind filter. | ✓ |  |

## Tables (30, 4 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `audit-log` | Every event on one row: time, who, action, what (with before and after values), result and IP. Search, an action filter and a failed count on top. | ✓ |  |
| `audit-log-detail` | List of events on the left and the selected event on the right: who, when, IP, result and a before and after table for every field. | ✓ |  |
| `audit-log-pro` | The audit log for daily use: search, filter by who, action, result and time, click a row for before and after values, paging and CSV export. | ✓ |  |
| `audit-log-terminal` | Audit log as plain monospace lines like tail -f: time, tick, who, action, target and changes on one line, with a date line per day and failed lines in red. | ✓ |  |
| `audit-record-history` | The History panel for one record: who changed which field from what to what, newest first, with a field picker to follow one value over time. | ✓ |  |
| `audit-timeline` | Audit log as a vertical timeline under Today, Yesterday and date headings, each event a sentence with its before and after values in a small box. | ✓ |  |
| `cohort-table` | Retention triangle: a row per signup group, a column per period, each cell the percent still active and tinted by it. | ✓ |  |
| `comparison-table` | Plans across the top, features down the side, a check, dash or text in each cell. For pricing pages. | ✓ |  |
| `data-table` | Sortable columns, a search box and pagination, with optional row selection and bulk actions, column visibility menu, sticky header, toolbar slot, row action menus and clickable rows. You pass rows and column definitions. | ✓ |  |
| `editable-grid` | A table you type into like a spreadsheet: arrow keys, range selection, copy and paste with Excel, undo, lists in cells, and checks that mark a bad value without losing it. | ✓ | ✓ |
| `entry-lines` | Lines you type fast, for a bill, a purchase order or a journal: Enter goes to the next field, and after the last one it adds a line. Each line becomes a small form on a phone. | ✓ |  |
| `feature-flag-table` | Flags with a switch, key, environments and a rollout slider (percent of users) that dims while off. Searchable, controlled. | ✓ |  |
| `file-manager` | Folder browser with breadcrumb, list and grid views, selection and double-click or Enter to open. | ✓ |  |
| `filter-bar` | Removable filter chips with an Add filter menu: pick a field, then a value. | ✓ |  |
| `journal-entry` | Double entry for the books: every amount is debit or credit, a new line already holds what is missing, and it only saves when both sides match. | ✓ |  |
| `json-tree` | Collapsible JSON viewer with colour-coded values, counts on closed branches, expand and collapse all, and copy path or copy JSON. | ✓ |  |
| `leaderboard` | Ranked people or teams with avatars, score bars, gold, silver and bronze badges and place changes. Sorted for you; bars fill in on scroll. | ✓ | ✓ |
| `log-viewer` | Terminal-style log pane: coloured levels with counts as filters, search with marked matches, and a Follow switch that tracks new lines. | ✓ |  |
| `order-pipeline-table` | Orders in a pipeline, one row each: customer with avatar, value with a note, a segmented stage bar with the current stage named and a stalled-days warning, owner, due date and hover actions. | ✓ |  |
| `permission-matrix` | Roles by permissions grid of checkboxes with per-column toggle and locked roles. | ✓ |  |
| `pivot-table` | Cross-tab of your rows: one field down the side, another across the top, sum, count, average, min or max in each cell, with totals and heat shading. | ✓ |  |
| `resizable-table` | Table whose columns resize by dragging the header edge or with the arrow keys. Scrolls sideways when wider than the card. | ✓ |  |
| `saved-views` | Menu of saved table setups: pick one, save the current one under a name, delete. | ✓ |  |
| `sortable-list` | Reorder rows by dragging with a mouse or finger, or with the arrow keys on the grip. Rows slide into place. No drag library. | ✓ | ✓ |
| `sparkline-table` | A table where every row has its own trend line and a green or red change chip. Metrics by team, product or region. | ✓ |  |
| `stock-count` | Count the shelf against the books, by typing or by scanning. Where they differ it asks why, shows what the difference is worth and gives you only the changes. | ✓ |  |
| `table` | Dense table parts with hover rows, a selected state, footer and caption. | ✓ | ✓ |
| `tree-table` | Table whose rows have child rows. Expand and collapse branches by click or arrow keys. | ✓ |  |
| `virtual-list` | Windowed list that renders only the visible rows. 100,000 items stay smooth. | ✓ |  |
| `webhook-log` | Recent webhook deliveries with status, time and duration. Open one for request and response bodies; failed ones can be resent. | ✓ |  |

## Charts (64, 11 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `area-chart` | Smooth gradient areas, stacked or overlapping, that wipe in on scroll. Hover for a readout across series. | ✓ |  |
| `bar-list` | Ranked list with a bar behind each row: top pages, products, sources, countries. | ✓ | ✓ |
| `bar-race` | Bars that re-sort and grow as time moves, frame by frame, with play and a scrubber. Shows who overtakes whom. | ✓ |  |
| `box-plot-chart` | Spread per group: box for the middle half, median line, whiskers and outlier dots. Boxes open from the median; hover for the five numbers. | ✓ |  |
| `budget-bars` | Spent against budget, one animated bar per line: blue while fine, amber when close, full red once over. A pill says it in words, the spent amount counts up, and what is left or over sits under the bar. | ✓ |  |
| `bullet-chart` | A KPI against its target in one thin row, with shaded bands for poor, ok and good. The bar slides in on scroll. | ✓ |  |
| `bump-chart` | Rank over time as smooth lines that swap places. Lines draw in one by one; hover a line or name to follow it. | ✓ |  |
| `butterfly-chart` | Two bar sets back to back around shared rows, like a population pyramid. Bars grow outward from the middle. | ✓ |  |
| `candlestick-chart` | Open, high, low and close per period. Green closed up, red closed down. Candles grow from their midpoint in sequence; hover for the four numbers. | ✓ |  |
| `charts` | Sparkline, bar chart and donut in plain SVG. No chart library. | ✓ | ✓ |
| `chord-chart` | Flow between every pair of items around a circle. Arcs sweep in, then ribbons fade in; hover an item to keep only its ribbons. | ✓ |  |
| `circle-pack-chart` | One bubble per item, area by value, packed into a cluster. Bubbles pop out from the center biggest first; hover for the share. | ✓ |  |
| `combo-chart` | Bars, smooth lines and smooth areas on one chart, with an optional second scale on the right. Many values read together; hover a month for all of them. | ✓ |  |
| `desk-kit` | Dashboard pieces: a page greeting that draws its accent rule, headline tiles with a filled hero and trend line, rounded bars with a labelled highlight, and a tick dial. | ✓ |  |
| `dumbbell-chart` | Change per item as two dots joined by a line: before and after, plan and actual. Green when good, red when bad. | ✓ |  |
| `forecast-chart` | Solid line for what happened, dashed line inside a shaded band for what is expected. The band is the likely range. | ✓ |  |
| `funnel-chart` | Conversion funnel with a bar per stage and the step-to-step rate. | ✓ | ✓ |
| `gauge` | Half-circle meter with a needle that swings to the value. | ✓ | ✓ |
| `half-donut-chart` | A semicircle split into parts with a total under the arch. Half the height of a donut, so it fits dashboard cards. | ✓ |  |
| `health-vitals` | Heart rate drawn from your readings with low and high, a list of other measurements, and a water counter. | ✓ |  |
| `heat-calendar` | One month as a calendar grid, every day tinted by its value. Hover a day for its number; click to select. | ✓ |  |
| `heatmap` | Contribution-style grid for daily activity. Cells pop in column by column. | ✓ |  |
| `histogram-chart` | Counts how many values fall in each range from raw data, with a smooth curve over the bars. Bars rise in turn. | ✓ |  |
| `india-map` | India by state and union territory, with a 3D bar or pin standing on every state in your data. Zoom and pan it; click a name in the list to highlight a state. | ✓ |  |
| `kpi-strip` | A row of headline numbers sharing one border with dividers between them, with change arrows. The strip at the top of a dashboard. | ✓ |  |
| `line-chart` | Multi-series line or area chart in plain SVG with grid, axis labels, legend and a hover readout. | ✓ | ✓ |
| `live-chart` | Streaming line chart that slides left as new values arrive. You give it a function for the next value; pause it any time. | ✓ |  |
| `lollipop-chart` | A bar chart as a thin stick with a dot on the end, sorted largest first. Lighter than bars when there are many items. | ✓ |  |
| `marimekko-chart` | Stacked 100% bars whose widths also mean something: column width is group size, block height is mix. Columns grow up on scroll. | ✓ |  |
| `matrix-heatmap` | Rows by columns shaded by value: traffic by hour and weekday, cohort retention. Cells fade in as a wave; hover lights up the row and column. | ✓ |  |
| `network-graph` | Dots joined by lines for services, people or links. Settled layout (no jitter); hover lights up neighbours, click selects. | ✓ |  |
| `outcome-bar` | One thick rounded bar split green and red in proportion (won vs lost), a pale piece for what is still open, a big conversion number above and the counts under each part. | ✓ |  |
| `pace-chart` | Burn-up for a monthly target: running total, the straight line you should be on, a dashed projection to month end, the target line and an ahead or behind pace chip. | ✓ |  |
| `parallel-coordinates` | One vertical axis per measure and one line per item crossing each at its value. Compare many measures at once; hover to isolate a line. | ✓ |  |
| `pareto-chart` | Causes sorted by size as bars plus a running-total line with an 80% mark. Shows which few causes matter most. | ✓ |  |
| `pie-chart` | Slices of one whole that sweep around on scroll. Hover a slice or legend row and it pulls out. | ✓ |  |
| `progress` | Thin progress bar with four tones. | ✓ | ✓ |
| `progress-ring` | Circular progress with an eased stroke animation. | ✓ | ✓ |
| `punch-card-chart` | A grid of dots where dot size is the value, like commits by weekday and hour. Dots pop in on a diagonal wave. | ✓ |  |
| `radar-chart` | Spider chart for several scores on the same axes: a pentagon with five, a hexagon with six. Shapes grow from the center on scroll; hover a legend name to highlight a series. | ✓ | ✓ |
| `radial-bar-chart` | Concentric rings, one per goal, that sweep in on scroll. Legend hover highlights a ring; the middle takes any content. | ✓ |  |
| `radial-line-chart` | A line chart bent into a circle for things that repeat: 24 hours, 12 months. A smooth closed shape grows from the middle. | ✓ |  |
| `range-gauge` | Speedometer in coloured bands (poor, fair, good) with a needle that swings to the value and a big number. | ✓ |  |
| `return-calculator` | Rental property sliders with net and gross yield, yearly and monthly income, and a bar showing where the rent goes. | ✓ |  |
| `ridgeline-chart` | One smooth curve per row, overlapping like mountain ridges on a shared scale. Ridges rise in turn; hover one to bring it forward. | ✓ |  |
| `ring-chart` | Concentric progress rings, one per measure against its own goal (move, exercise, stand). Rings sweep in on scroll. | ✓ |  |
| `rose-chart` | Polar area chart: equal-angle petals whose length is the value. Petals bloom from the center in turn; hover one to read it. | ✓ |  |
| `sankey-chart` | Flow diagram where ribbon width is the amount: traffic to page to outcome, budget to team. Ribbons draw in; hover follows a flow. | ✓ |  |
| `scatter-chart` | Scatter and bubble chart with axis labels, groups by color and a nearest-point hover. Points pop in one by one on scroll. | ✓ |  |
| `slope-chart` | One line per item between two moments. Steep means big change, crossing means swapped places. Green rose, red fell. | ✓ |  |
| `stacked-bar-chart` | Bars split into colored segments that grow in on scroll, with a hover breakdown and legend. Sessions by device, revenue by plan. | ✓ | ✓ |
| `stat-card` | KPI tile with value, trend delta and a sparkline slot. | ✓ | ✓ |
| `stream-chart` | Streamgraph: smooth stacked flows around a center line to show shifts in mix over time. Ripples in from the left; hover a flow to focus it. | ✓ |  |
| `sunburst-chart` | A hierarchy as concentric rings: each ring splits its parent. Rings sweep outward; hover a slice to light up its parents and children. | ✓ |  |
| `token-usage-chart` | AI spend at a glance: tokens per day split into input, output and cached, with totals and an estimated cost from your prices. | ✓ |  |
| `treemap` | Tiles sized by value, packed to stay square. Budget by team, revenue by product. Spring in on scroll; hover lifts one tile and dims the rest. | ✓ |  |
| `uptime-bar` | Status-page strip with one tick per day in green, amber or red, the uptime percentage and an incident note on hover. | ✓ | ✓ |
| `usage-meter` | Plan usage rows for a billing page: used of limit, percent, blue to amber to red as it fills, overage spelled out, unlimited rows. | ✓ |  |
| `venn-chart` | Two or three overlapping circles with a count in every region: who is in one group, who is in several. | ✓ |  |
| `waffle-chart` | A grid of 100 squares, each one percent of the whole. Squares pop in as a wave; hover a legend row to light up its squares. | ✓ |  |
| `waterfall-chart` | How a start number becomes an end number: green adds, red subtracts, blue totals. Bars drop in one after another with connector lines. | ✓ |  |
| `word-cloud` | Words sized by how often they appear, biggest in the middle. Words grow in; hover to focus one, or make them clickable filters. | ✓ |  |
| `world-map` | Countries on a flat map or a draggable globe, with a 3D bar or pin standing on every country in your data. Zoom, pan and spin it; click a name in the list to highlight a country. | ✓ |  |
| `year-heatmap` | A whole year as small squares, one per day, columns are weeks (the GitHub contributions graph), tinted in five steps by value. | ✓ |  |

## Planning (12, 4 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `approval-flow` | Chain of approvers with decisions, comments and times. The current approver gets Approve and Reject buttons. | ✓ |  |
| `challenge-tracker` | A day-by-day challenge such as a no-spend month: numbered day grid, current and best streak, money saved and a check-in with undo. | ✓ |  |
| `gantt` | Schedule view with a bar per task, progress fill, weekend shading and a today line. | ✓ |  |
| `hierarchy` | Vertical tree for any parent and child data: departments and sub-departments, locations, categories, accounts. Joining lines, the way to the selected item lit up, numbers that add up the tree, drag to move, tick boxes, search, row actions and full keyboard control. | ✓ | ✓ |
| `kanban` | Columns of cards you drag with a mouse or finger: the card lifts, a space opens where it will land and the rest slide aside. Alt and the arrow keys move a focused card. No drag library. | ✓ | ✓ |
| `onboarding-checklist` | Getting-started card with a progress bar, tick-off items, short help text and actions. Collapsible. | ✓ | ✓ |
| `orderlane-kanban` | Kanban in three levels: collapsible status groups, fixed-width status columns and cards you drag between them. Edge auto-scroll, locked cards, a + on each column and a hook for gating a move on an attachment. Controlled, no drag library. | ✓ |  |
| `org-chart` | Reporting tree with connector lines and collapsible teams. | ✓ |  |
| `review-inbox` | Customer reviews to answer: To reply and Replied lists beside the chosen review and its reply box. Drafts survive switching and failed sends. | ✓ |  |
| `roadmap-timeline` | A light roadmap: one bar per item along a month axis, coloured by group, with progress inside and a line for today. | ✓ |  |
| `shift-roster` | A week of shifts, people down and days across. Drag to place a shift; it checks rest between shifts, leave and contract hours, and shows which days are still short. | ✓ | ✓ |
| `swimlane-timeline` | Rows for people, teams or machines with bars on a shared day axis. Overlapping bars stack; a line marks today. | ✓ |  |

## Reports (21, 0 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `attendance-report` | Attendance report screen: headline attendance, absences and hours, then a table with present, absent, late, leave and attendance percent per person, with totals. | ✓ |  |
| `audit-report` | Audit report: scope, overall opinion, a count of findings by severity, then each finding with reference, evidence and recommendation, worst first. | ✓ |  |
| `balance-sheet` | Balance sheet as a statement table: totals of assets, liabilities and equity up top, then each section with subtotals and a check that it balances. | ✓ |  |
| `expense-report` | Employee expense claim: total, amount payable and missing receipts up top, then itemised lines with a receipt flag and totals by category. | ✓ |  |
| `feedback-report` | Customer feedback report: average rating with change, star distribution, NPS, themes with mentions and a quote, and a summary. | ✓ |  |
| `incident-report` | Post-incident report: severity, key facts, impact, root cause, timeline and follow-up actions with owners. | ✓ |  |
| `income-statement` | Profit and loss report: income and expense sections, totals and net profit, with a last-period column and percent change. Negatives in brackets. | ✓ |  |
| `inspection-report` | Inspection report: result and counts up top, then a table per area with a pass, fail or N/A mark and note for each check. | ✓ |  |
| `invoice` | Printable invoice with number, status, from and bill-to, line items, tax and total computed from the lines. | ✓ |  |
| `lab-report` | Laboratory results where every row draws its reference range as a track with the value as a marker, so high and low results show at a glance. Flags worked out from the range. | ✓ |  |
| `payroll-summary` | Payroll summary screen: gross, deductions and net up top, then basic, allowances, gross, deductions and net pay per person with totals and net pay by department. | ✓ |  |
| `performance-review` | Performance review: overall score and employee facts up top, goals scored 1 to 5 with comments, competency scores, strengths and areas to improve. | ✓ |  |
| `print-sheet` | A sheet of paper on the screen (A4, A5, Letter or an 80 mm receipt) that prints without the page around it, with its header and footer on every page. printElement prints any other part of a page. | ✓ |  |
| `project-status-report` | Project status report: health, milestones done, budget used and open risks up top, then a milestone table, budget bar, risks with owners and next steps. | ✓ |  |
| `report-card` | School report card screen: student, overall grade and attendance up top, then a marks table per term with average and letter grade per subject, and a teacher note. | ✓ |  |
| `report-view` | The frame the befui reports share: a toolbar with title, period and print button, a strip of headline numbers, sections of full-width tables, and a footer. | ✓ |  |
| `sales-report` | Sales report screen: revenue, orders and average order up top, a breakdown table with each share of revenue, top products and a summary. | ✓ |  |
| `sprint-report` | Sprint report built around a burndown chart with an ideal line, plus committed, completed and spilled points, a velocity strip, and what shipped and slipped. | ✓ |  |
| `stock-report` | Inventory report: on hand against reorder level, value per item, Low and Out flags and a list of what to reorder. | ✓ |  |
| `test-report` | Test run report: pass rate and verdict, build facts, a table per suite with a pass bar, and each failure with its message and location. | ✓ |  |
| `timesheet-report` | Timesheet report: total and billable hours up top, then hours per project per day with row and column totals and a shortfall against expected hours. | ✓ |  |

## Commerce (10, 8 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `coupon-input` | Promo code field with async validation, an error message and a removable applied chip. | ✓ | ✓ |
| `credit-card` | Payment card preview that flips in 3D to show the CVV. Formats as the user types, guesses Visa, Mastercard, AmEx or RuPay, and can mask the number. | ✓ | ✓ |
| `invoice-entry` | Type a GST bill: the customer sets the state, the item fills in HSN code, rate and tax. It works out CGST and SGST or IGST, rounds the total, writes it in words and checks the GSTIN. | ✓ |  |
| `order-summary` | Cart lines with subtotal, discount, shipping, tax and total computed for you. Slots for a coupon field and a checkout button. | ✓ | ✓ |
| `order-tracker` | Delivery progress as steps joined by a line that fills up to the current one. Horizontal on wide screens, vertical on phones. | ✓ | ✓ |
| `pricing-card` | Plan card whose price counts to the new value. The highlighted plan gets a travelling border beam. | ✓ | ✓ |
| `pricing-comparison` | The feature grid under a pricing page: plans across the top, features down the side, checks and short text in the cells. | ✓ |  |
| `product-card` | Product tile with image, rating, price with strike-through, discount tag, wishlist heart and Add button. Also exports Price. | ✓ | ✓ |
| `rating-breakdown` | Review summary: big average, stars and a bar per star level. Rows can act as filters. Bars fill in on scroll. | ✓ | ✓ |
| `testimonial-card` | Customer quote with avatar, role and optional star rating. | ✓ | ✓ |

## Time (12, 6 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `analog-clock` | SVG clock for any time zone, with a second hand that ticks with a small bounce. | ✓ |  |
| `cron-builder` | Pick a schedule in words (every N minutes, daily, weekly, monthly) and get the cron expression, a plain sentence and the next three runs. Custom mode checks your own. | ✓ |  |
| `date-preset-select` | A compact Last 7 days dropdown for dashboards: pick a preset and get a from and to range. | ✓ |  |
| `day-agenda` | One day as a time grid: events sit at their time, overlapping ones share the width, a red now-line marks the time. | ✓ | ✓ |
| `event-calendar` | Month view with events on their days, multi-day spans, +n more overflow, locale-aware names and RTL arrows. | ✓ |  |
| `relative-time` | "3 minutes ago", kept live. Hover for the full date. Uses Intl, so it speaks your locale. | ✓ | ✓ |
| `stopwatch` | Start, pause, lap and reset, down to hundredths of a second. | ✓ | ✓ |
| `time-picker` | Hour, minute and AM/PM segments you type into or step with arrow keys. 12 or 24 hour. | ✓ | ✓ |
| `timer` | Countdown with a ring that drains smoothly, presets and an onDone callback. | ✓ | ✓ |
| `timezone-picker` | Search every time zone by city or region and see its offset and the time there now. Starts on your own zone. | ✓ |  |
| `week-strip` | Seven day pills with previous and next week arrows, a selected day and dots under days that have something. Arrow keys move the day. | ✓ | ✓ |
| `world-clock` | Cities with live local time, a day or night icon and the hour difference from you. | ✓ |  |

## AI (17, 12 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `agent-trace` | An AI agent run as a tree of model calls, tool calls and lookups, each with a bar on a shared time scale. Click a step for its input and output. | ✓ |  |
| `ai-chat` | A whole AI chat in one piece: a conversation that follows the newest message with a Latest button, a greeting and starter prompts while empty, a thinking row and the prompt box pinned below. | ✓ | ✓ |
| `ai-message` | One message in an AI chat: a right-aligned user bubble, or an assistant answer with copy, regenerate and thumbs actions and a blinking caret while it streams. | ✓ | ✓ |
| `artifact-panel` | The side panel next to a chat for what the AI made: Preview and Code tabs, copy, download, expand and close. | ✓ |  |
| `attachment` | A file attached to a prompt: icon or thumbnail, name, size, an upload progress line, an error state and a remove button. | ✓ | ✓ |
| `citation-popover` | A numbered citation inside an answer that opens a card with the site, title and quote on hover or focus. The number is a real link. | ✓ |  |
| `eval-table` | Test questions run against several models or prompt versions side by side: pass rate per column, pass or fail per cell, open a row for every answer. | ✓ |  |
| `message-feedback` | Thumbs up or down for an AI answer, then reasons and an optional note. Sends once, only when the person presses Send. | ✓ |  |
| `model-picker` | Compact button that opens a list of models with a description, context size and tags such as Fast or Vision. | ✓ | ✓ |
| `prompt-input` | The box you type a prompt into: grows with the text, Enter sends, Shift+Enter adds a line, and the send button turns into Stop while a reply streams. | ✓ | ✓ |
| `prompt-suggestions` | Starter prompts for an empty chat, as two-line cards or compact chips. Selecting one fills the prompt box. | ✓ | ✓ |
| `sources` | Numbered citation chips (Cite) to drop inside an answer, and a SourceList of cards with title and site under it. | ✓ | ✓ |
| `streaming-text` | Text that arrives word by word, each word fading up out of a soft blur, with a caret that follows the last one. Screen readers get the full text at once. | ✓ | ✓ |
| `thinking` | A shimmering "Thinking" status with bouncing dots, or a collapsible list of the steps the model is working through that settles into "Thought for 4s". | ✓ | ✓ |
| `token-meter` | How much of a model context window is used: a bar that turns amber and red as it fills, token counts, an optional cost, and a split by prompt, files and reply. | ✓ | ✓ |
| `tool-call` | A card for one tool or function call an AI made: name, running, done or failed, how long it took, and its input and output to expand. | ✓ | ✓ |
| `voice-wave` | Audio level bars for a voice input: they dance while listening and settle to a line when paused. Drive them with a real level or leave them idle. | ✓ | ✓ |

## Motion (11, 5 on Flutter)

| Component | What it is | HTML | Flutter |
|---|---|:-:|:-:|
| `border-beam` | A light beam that circles the border. For pricing cards and featured content. | ✓ |  |
| `confetti` | Burst of confetti from any button, or call fireConfetti(x, y) yourself. | ✓ |  |
| `countdown` | Live countdown with flipping digits. | ✓ | ✓ |
| `marquee` | Endless logo or tag scroll with edge fade. Pauses on hover. | ✓ | ✓ |
| `motion-hooks` | The shared motion behind boards, lists and menus: items slide to their new places, a dragged item lifts and follows a mouse or finger, and one highlight stretches to the chosen item. |  |  |
| `number-ticker` | Counts up to a value with easing once it scrolls into view. | ✓ | ✓ |
| `reveal` | Scroll-in fade-up wrapper, a group that brings cards in one after another, and a blur-in headline. One IntersectionObserver each. | ✓ |  |
| `shimmer-text` | Text with a light sweep passing over it. | ✓ | ✓ |
| `spotlight-card` | Card with a glow and border highlight that follow the cursor. | ✓ |  |
| `tilt-card` | 3D card that tilts toward the cursor with a moving sheen. | ✓ |  |
| `typewriter` | Types, holds and deletes phrases in a loop. Static for reduced motion. | ✓ | ✓ |

## Blocks (76)

Full screens built from the components, with mock data you swap for your own API.

| Block | Module | What it is |
|---|---|---|
| `admin-shell` | App frames | Full app frame: grouped sidebar with nested links, topbar with search, alerts and user menu, and a dashboard page. |
| `api-keys-page` | Account | Create, reveal, copy and revoke keys, with a masked secret and an empty state. |
| `billing-page` | Account | Current plan with seat and storage usage bars, payment method card and an invoice history table. |
| `calendar-app` | App pages | Month and week calendar where you click a day or press New event to add an event in a dialog. |
| `chat-app` | App pages | Conversation list with unread badges beside a thread with a composer and a typing indicator. |
| `checkout-page` | Shop | Delivery address form with validation, shipping options, coupon code and a live order summary. |
| `contact-page` | Marketing | Contact form with validation and a confirmation, beside an FAQ accordion. |
| `employee-directory` | People | Searchable table with status filter, row selection, actions and pagination. |
| `erp-starter` | Starters | A small working app: sign in, overview, bills with a list, a printable bill and a GST bill form, stock count and accounts. All screens share one set of data, so a payment on a bill shows everywhere. One command adds all of it. |
| `inbox` | App pages | Two-pane mail view: searchable list with unread dots, message reader with reply, archive and delete. Single pane on mobile. |
| `invoice-page` | Shop | A full invoice with print, download and send actions. |
| `kanban-board-page` | App pages | Full-page board with search, a priority filter, column totals and a dialog for each task. Drag a card or move it with Alt and the arrow keys. |
| `landing-page` | Marketing | Whole marketing page: navbar, hero, logos, feature grid, stats, FAQ, call to action and footer. |
| `leave-approvals` | People | Manager inbox with tabs, balance bars and approve or reject toasts. |
| `leave-request-form` | People | Date range, approver combobox, multi-select notify list, working-day count and field validation. |
| `new-hire-form` | People | Sectioned onboarding form with ten dropdowns: selects, searchable comboboxes and a multi-select, plus required-field validation. |
| `not-found-page` | Errors | A terminal-style 404: block-letter ASCII art with a flickering zero, and a working prompt that searches your routes and suggests close matches. Swap the route list and reuse it for 403 and 500. |
| `notifications-page` | Account | Full-page inbox with All and Unread tabs, mark as read and mark all read. |
| `onboarding-wizard` | Account | Four-step setup (profile, team, preferences, done) with a stepper, validation and values kept when you go back. |
| `otp-verify` | Sign in | Six-digit code entry with a resend countdown, an error state and a success screen. |
| `pricing-page` | Marketing | Headline, monthly or yearly switch, three plan cards with a highlighted one, and an FAQ. |
| `profile-page` | Account | Cover and avatar header with actions, then About (details list) and Activity (timeline) tabs. |
| `reports-table` | App pages | Searchable, filterable, sortable reports table with row action menus and a details drawer. |
| `reset-password` | Sign in | Four steps: ask for email, check your inbox with a resend timer, choose a new password, done. |
| `server-error-page` | Errors | A 500 page with a retry that loads, a status link and a short incident timeline. |
| `settings-page` | Account | Profile form with photo and phone number, notification switches and language and time zone, in tabs. |
| `sign-in` | Sign in | Login card with validation, loading button and an error alert. |
| `sign-up` | Sign in | Registration card with name, email, password strength meter, terms checkbox, validation and a check-your-inbox confirmation. |
| `team-page` | Marketing | Heading, a grid of team members with roles and short bios, and a hiring call to action. |
| `top-nav-layout` | App frames | App frame with a top navigation bar instead of a sidebar, with notifications, theme toggle and user menu. |
| `user-management` | Account | Team members table with search, sort, role and status, row actions (suspend, remove) and an invite dialog with validation. |
| `accounts-overview` | Daily work | The first screen for whoever keeps the books. The bank balance for the next eight weeks with its lowest day, worked out from bills, salaries, GST and how late each customer usually pays. Also bills to collect and pay, GST and bank lines to match. |
| `analytics-dashboard` | Sales | The sales of a business on a board you arrange yourself: drag cards, pull them larger, remove them, and add more from a tray of live previews. Profit against the period before, who it comes from (press one and the whole board follows), the busiest day, customers who came back, best sellers with the days their stock lasts, and a field that answers questions from the same orders. |
| `box-office` | Sales | One performance seen as its seats. Sell, hold and release on the plan, find seats side by side, and set a price for each part of the house against a forecast of opening night. |
| `bus-depot` | Operations | A night in an electric bus depot, drawn as ribbons of power from the grid to each bus. Change who charges first or the site limit and see which buses leave without enough. |
| `campaign-performance` | Sales | Campaign overview: owner profile, goal tiles with gradient fills, a reach and leads chart you can scrub by month, upcoming sends and channel goals. |
| `cash-ahead` | App layouts | No sidebar: the top of the page is the bank balance from edge to edge, with the bar floating in it, and the figure moves into the bar when you scroll. Slide along the line to any day of the next six weeks. If money runs short, it names the payment that can wait, and the line moves at once. |
| `control-tower` | Operations | A logistics view where the map is the whole screen. Shipments move along their routes while the list, the shipment detail and the status totals float over it. |
| `crm-desk` | Sales | A sales dashboard with a floating sidebar: totals, revenue, the deal closest to closing, tasks, a pipeline you advance and a team ranking. |
| `deal-radar` | Sales | Open deals circle today: the closer to the middle, the sooner they close, the bigger, the more they are worth. Drag one in or out to change its date, and warm up the ones nobody has called. |
| `ecommerce-dashboard` | Sales | Marketing-style dashboard: KPI tiles, a best-seller tile, sales overview as stacked monthly bars you can pick, a channel donut that follows the pick, recent orders and top products. |
| `energy-day` | Home and health | A solar home drawn as a 24-hour clock. Turn the hand to read any half hour by source, move appliances to other times, and the cost, the battery and the clock are worked out again. |
| `finance-dashboard` | Money | Money overview: a balance card, income against spending bars with a 6 or 12 month switch, recent activity, a working quick transfer, a tip tile that moves money to a goal and savings goals. |
| `home-desk` | Home and health | A smart home dashboard with a floating sidebar: devices by room, one-tap scenes, a cooling plan you paint, all off and weekly energy use. |
| `hr-overview` | Daily work | The first screen for whoever looks after people. Two weeks of who is away, with how many are left each day, and for every leave request how thin the team would get. Also late days, papers that end and open roles. |
| `hrms-overview` | Teams | People dashboard: a planned-absences timeline with weekends hatched and pending leave you approve in place, upcoming events, onboarding progress and an assistant that answers HR questions. |
| `incident-room` | Operations | An outage you can play back. One time cursor drives the service map, a strip of errors for each service and the log, so you see what broke first; roll it back and watch the services recover. |
| `invoice-deck` | Money | Unpaid invoices stand one behind the other, the latest payers in front. Pull one forward, remind them or note the date they promised, and see at once whether the money is there on salary day. |
| `kitchen-pass` | Operations | A restaurant kitchen screen: paper orders hang on a rail with a running clock, dishes are crossed off as they are cooked, and a counter adds up what each station still has to make. |
| `lead-pipeline` | Sales | CRM inbox: a searchable deal list, a conversation with AI suggested replies, and a deal panel where you move the stage from New to Won. |
| `ledger-ops` | Money | A dense finance screen with top navigation: metric strips, revenue and costs with series toggles, costs by category and a filterable, sortable invoice table. |
| `office-desk` | App layouts | Orders, bills, stock and customers open as tabs, and two of them stand side by side. See an order wait for an item, open the item beside it, receive the goods, and watch the order turn ready. The first page shows two weeks of money due above the days and orders to send below them. |
| `order-trail` | Operations | One sales order as papers floating on a canvas: deliveries, invoices and payments joined by lines as thick as the quantity. The missing steps are dashed, and one press makes the next paper. |
| `orders-overview` | Daily work | The first screen for whoever sends and buys. It draws the next four weeks of each item: how long it lasts, when new stock is here and the days without it. Also orders to send, deliveries coming in, sent on time and stock that is not moving. |
| `owner-overview` | Daily work | The first screen of an ERP. Five figures, each with its chart, a plain sentence and its rows: sales, money received, unpaid bills, orders to send and low stock. A side column lists what needs a decision, and works from your own rows. |
| `people-wall` | Teams | Leave requests on a wall of solid colour. Pick one and every team shows who would be missing, day by day; if a team falls short, it finds the next dates that work and offers those instead. |
| `project-overview` | Teams | Task management screen: a filled total tile, project analytics with hatched day bars, a reminder, team collaboration, a progress ring and a working time tracker. |
| `property-desk` | Money | A property investor dashboard with a floating sidebar: portfolio value, rent to chase, value by city, yields, searchable homes and a return calculator. |
| `reorg-planner` | Teams | Try out a new company structure before you announce it. Drag teams in the tree and see department size against today, teams per lead, and a list of every change you can put back. |
| `revenue-studio` | Sales | The sales funnel as five very large hatched bars. Ask what happens if a few more of every hundred went on at one step, and the money, the goal and the reasons they stop all answer. |
| `sales-dashboard` | Sales | Revenue-first sales report: one large total with change chips, a dark best-deal tile, revenue by rep, a sales streak, deals by source that drive a hatched monthly chart, and weekly sales dynamics. |
| `sales-home` | App layouts | A page cut out of a dark frame: the menu item you are on flows into the page, and the corners of the cards make room for their buttons. Inside is the day of somebody who sells: what is won this month, calls and visits to tick off, and open deals by stage. Press a stage and the list follows; move a deal on and every figure moves with it. |
| `sales-overview` | Daily work | The first screen for whoever sells. Every open deal is a block as wide as its amount on the stage it has reached, the quiet ones are marked, and beside it are the calls to make, the quotes to chase and why deals were lost. |
| `store-day` | Daily work | The day of a chain of shops on one clock. Drag it back and every number is the one of that hour. The headline is the filter, shifts are pulled longer when the counter is short, shelves show when they run empty and which shop can help, and the day ends on a till receipt you count, print and share. |
| `studio-planner` | Teams | A resource planner where the timeline is the interface: people down the side, twelve weeks across, bars you select and move, and overlap detection per person. |
| `task-desk` | Teams | A personal task list: greeting, a summary strip, this-week and next-week projects whose status you cycle, a schedule you step through by day, and notes you tick off. |
| `team-pulse` | Teams | Team progress: three headline numbers, a performance chart against the last period with a tooltip you scrub, current tasks, a profile and a live activity feed. |
| `tower-section` | Operations | An office tower cut open. Move the hour to see people come and go, find floors that are lit for nobody, and set the light and cooling timers to match. |
| `trading-desk` | Money | A dense market terminal with a scrolling tape, a watchlist that drives a candlestick chart, an order book, a buy and sell ticket and open positions. Square corners, monospace figures, no cards. |
| `train-loader` | Operations | A freight train from the side, to scale. Pick a box and the wagons show where it may stand, or the rule that stops it: weight, sockets for cold boxes, distance between dangerous goods. |
| `turbine-check` | Operations | A wind turbine cut open. Pick a part to read it, then drag the repair over five days of wind: it says when nobody may climb, and what waiting costs in lost power. |
| `vitals-hub` | Home and health | A personal health hub with no sidebar: soft floating tiles, activity rings you can pick, sleep and water you can edit, and a dock that switches Today, Week and Month. |
| `ward-board` | Operations | A hospital ward as its floor plan. Pick someone who is waiting and the beds that suit them light up, discharge and clean beds, and see if there will be room tonight. |
| `warehouse-floor` | Operations | Stock as a 3D floor of racks that fills the screen, with panels floating over it. Colour the racks by days left, money tied up or what is not moving, and build an order that fits each rack. |
| `wealth-review` | Money | Savings as one hundred dots, one for each percent. Dots that drifted wear the colour of where they belong, and the trades that fix it are worked out in whole units, with the tax. |
| `wellbeing-desk` | Home and health | A health dashboard with a floating top menu: heart rate, water, medicines, weekly steps and a 30-day habit. |
