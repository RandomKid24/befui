# Brand icons (`brand-icons`)

> Logos of popular services as single-colour SVGs that follow the text colour, for sign-in buttons and integration lists.

Group: Display. See it work: https://befui.vercel.app/#/components/brand-icons

## When to use it

- Group content. Others for this job: `qr-code` (drawn in the page, no service), `card`, `accordion`, `collapsible`, `description-list` (label and value pairs).

## Add it

```bash
npx github:RandomKid24/befui add brand-icons
```

```tsx
import { GoogleIcon, GithubIcon, GitlabIcon, AppleIcon, XBrandIcon, FacebookIcon, InstagramIcon, YoutubeIcon, TiktokIcon, RedditIcon, TwitchIcon, DiscordIcon, WhatsappIcon, TelegramIcon, SpotifyIcon, FigmaIcon, NotionIcon, DropboxIcon, GoogleDriveIcon, ZoomIcon, AtlassianIcon, JiraIcon, TrelloIcon, ShopifyIcon, StripeIcon, PaypalIcon, VisaIcon, MastercardIcon, MicrosoftIcon, LinkedinIcon, brandColors, brandIcons } from '@/components/ui/brand-icons';
```

The file lands in `src/components/ui/brand-icons.tsx`.

## Example

```tsx
import * as React from 'react';
import { brandColors, brandIcons } from '@/components/ui/brand-icons';
import { Toggle } from '@/components/ui/toggle';

const slug = (name: string) => name.replace(/Icon$/, '').replace(/Brand$/, '');

export default function BrandIconsDemo() {
  const [colour, setColour] = React.useState(false);
  return (
    <div className="grid w-full max-w-2xl gap-5">
      <Toggle variant="outline" pressed={colour} onPressedChange={setColour} className="justify-self-start">Brand colours</Toggle>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {Object.entries(brandIcons).map(([name, Icon]) => (
          <li key={name} className="grid justify-items-center gap-2 rounded-lg border p-3 text-xs text-muted-foreground">
            <Icon className="size-7 text-foreground" style={colour ? { color: brandColors[slug(name).toLowerCase()] } : undefined} />
            {slug(name)}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-google-icon>`, `<bef-github-icon>`, `<bef-gitlab-icon>`, `<bef-apple-icon>`, `<bef-x-brand-icon>`, `<bef-facebook-icon>`, `<bef-instagram-icon>`, `<bef-youtube-icon>`, `<bef-tiktok-icon>`, `<bef-reddit-icon>`, `<bef-twitch-icon>`, `<bef-discord-icon>`, `<bef-whatsapp-icon>`, `<bef-telegram-icon>`, `<bef-spotify-icon>`, `<bef-figma-icon>`, `<bef-notion-icon>`, `<bef-dropbox-icon>`, `<bef-google-drive-icon>`, `<bef-zoom-icon>`, `<bef-atlassian-icon>`, `<bef-jira-icon>`, `<bef-trello-icon>`, `<bef-shopify-icon>`, `<bef-stripe-icon>`, `<bef-paypal-icon>`, `<bef-visa-icon>`, `<bef-mastercard-icon>`, `<bef-microsoft-icon>`, `<bef-linkedin-icon>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/brand-icons.json

Source: https://befui.vercel.app/r/brand-icons.json (`files[0].content`).
