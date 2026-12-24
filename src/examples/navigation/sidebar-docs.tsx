import * as React from 'react';
import { SidebarDocs } from '@/components/ui/sidebar-docs';

// title, text, code
const pages: Record<string, [string, string, string]> = {
  intro: ['Introduction', 'Aureole gives your app people, teams and leave with one API.', 'GET https://api.aureole.example/v1'],
  install: ['Installation', 'Add the package. It works in the browser and on a server.', 'npm install @aureole/sdk'],
  quick: ['Quick start', 'Create a client, then ask for the people in your workspace.', "import { Aureole } from '@aureole/sdk';\n\nconst app = new Aureole(key);\nconst people = await app.people.list();"],
  auth: ['Authentication', 'Use an API key for your own server, and OAuth when other people sign in.', 'Authorization: Bearer <key or token>'],
  'auth-keys': ['API keys', 'Send your key with every request. Keep it on the server, never in a page that people open.', "curl https://api.aureole.example/v1/people \\\n  -H 'Authorization: Bearer sk_live_…'\n\n# 200 OK\n{ \"people\": [{ \"name\": \"Aarav Mehta\" }] }"],
  'auth-oauth': ['OAuth', 'Send people to this address. They come back to you with a code.', 'https://aureole.example/oauth/authorize\n  ?client_id=…\n  &scope=people.read'],
  webhooks: ['Webhooks', 'We call your address when something changes, and try again for a day if it does not answer.', '{ "event": "leave.approved", "person": "p_81" }'],
  errors: ['Errors', 'Every error has a code you can check and a sentence you can show.', '{ "code": "not_found", "message": "No such person" }'],
  api: ['REST API', 'All addresses, in the order you will need them.', 'GET   /people\nPOST  /people\nGET   /leave\nPATCH /leave/:id'],
  sdk: ['SDKs', 'The same calls in the language you use.', 'npm install @aureole/sdk\npip install aureole\ngo get aureole.example/go'],
};

function Page({ id }: { id: string }) {
  const [title, text, code] = pages[id]!;
  return (
    <article className="min-w-80 flex-1 overflow-auto p-6 text-sm leading-relaxed">
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-prose text-muted-foreground">{text}</p>
      <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-lg border bg-muted/60 p-4 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring">{code}</pre>
      <p className="mt-4 text-[13px] text-muted-foreground">Last changed on 12 December. Something missing? Write to us.</p>
    </article>
  );
}

const sections = [
  { title: 'Getting started', items: [{ id: 'intro', label: 'Introduction' }, { id: 'install', label: 'Installation' }, { id: 'quick', label: 'Quick start', tag: 'New' }] },
  { title: 'Guides', items: [
    { id: 'auth', label: 'Authentication', children: [{ id: 'auth-keys', label: 'API keys' }, { id: 'auth-oauth', label: 'OAuth' }] },
    { id: 'webhooks', label: 'Webhooks', tag: 'Beta' },
    { id: 'errors', label: 'Errors' },
  ] },
  { title: 'Reference', items: [{ id: 'api', label: 'REST API' }, { id: 'sdk', label: 'SDKs' }] },
];

export default function SidebarDocsDemo() {
  const [v, setV] = React.useState('auth-keys');
  return (
    <div className="flex h-[26rem] w-full overflow-x-auto overflow-y-hidden rounded-xl border bg-background">
      <SidebarDocs sections={sections} value={v} onChange={setV} />
      <Page id={v} />
    </div>
  );
}
