import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PORTFOLIO_MOCK_DATA } from './data/portfolio.mock';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render candidate name and all required portfolio sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(PORTFOLIO_MOCK_DATA.hero.name);
    for (const sectionId of ['about', 'architecture', 'experience', 'projects', 'skills', 'contact']) {
      expect(compiled.querySelector(`#${sectionId}`)).toBeTruthy();
    }

    const aboutText = compiled.querySelector('#about')?.textContent ?? '';
    expect(aboutText).toContain(PORTFOLIO_MOCK_DATA.about.education[0].degree);
    expect(aboutText).toContain(PORTFOLIO_MOCK_DATA.about.certifications[0].name);
  });

  it('should toggle dark and light theme via the theme button', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    const toggleBtn = compiled.querySelector('.theme-toggle-btn') as HTMLButtonElement;
    expect(toggleBtn).toBeTruthy();

    toggleBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    toggleBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('should render Email Me mailto action', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const emailLinks = Array.from(compiled.querySelectorAll('a[href^="mailto:"]'));
    expect(emailLinks.length).toBeGreaterThan(0);
    expect(emailLinks[0].textContent).toContain('Email Me');

    const cvLink = compiled.querySelector(`a[href="${PORTFOLIO_MOCK_DATA.hero.cvUrl}"]`) as HTMLAnchorElement;
    expect(cvLink).toBeTruthy();
    expect(cvLink.textContent).toContain('Download CV');
    expect(cvLink.getAttribute('target')).toBe('_blank');
  });
});
