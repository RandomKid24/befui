import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/ui/navbar';

export default function NavbarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border bg-card">
      <Navbar
        className="static"
        brand={<><span className="grid size-6 place-items-center rounded-md bg-primary text-xs text-primary-foreground">B</span>Beforth</>}
        links={[
          { label: 'Products', href: '#products', active: true },
          { label: 'Solutions', href: '#solutions' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Docs', href: '#docs' },
        ]}
        actions={<><Button variant="ghost" size="sm">Sign in</Button><Button size="sm">Get started</Button></>}
      />
      <div className="grid gap-3 border-t bg-muted/40 px-6 py-12 sm:px-10">
        <h3 className="max-w-md text-3xl font-semibold tracking-tight text-balance">Payroll that is done before lunch</h3>
        <p className="max-w-md text-sm text-muted-foreground">Hours, leave and tax come together by themselves. You check one page and press pay.</p>
        <div className="mt-2 flex gap-2"><Button>Try it for 30 days</Button><Button variant="outline">See the prices</Button></div>
      </div>
    </div>
  );
}
