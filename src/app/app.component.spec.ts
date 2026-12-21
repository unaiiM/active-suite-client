import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  async function render(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    });
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('redirects to the dashboard and shows its title', async () => {
    const el = await render('/');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Dashboard');
  });

  it('renders every section in the sidebar and marks the active one', async () => {
    const el = await render('/nodes');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Primary"] a'));

    expect(links.map((a) => a.textContent?.trim())).toEqual([
      'Dashboard',
      'Intelligence',
      'Nodes',
      'Credentials',
      'Vulnerabilities',
      'Paths',
      'Files',
      'Settings',
    ]);
    const active = links.filter((a) => a.getAttribute('aria-current') === 'page');
    expect(active.map((a) => a.textContent?.trim())).toEqual(['Nodes']);
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Nodes');
  });

  it('shows the active target and clears it when leaving', async () => {
    const el = await render('/dashboard');
    expect(el.textContent).toContain('Target 1');
    expect(el.textContent).toContain('0 Nodes');

    el.querySelector<HTMLButtonElement>('button[aria-label="Leave target"]')?.click();
    await TestBed.inject(Router).navigateByUrl('/files');
    await new Promise((resolve) => setTimeout(resolve));

    expect(el.textContent).toContain('No target selected');
  });
});
