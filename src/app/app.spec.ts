import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { PORTFOLIO_MOCK_DATA } from './data/portfolio.mock';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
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

    const avatarCard = compiled.querySelector('#home .avatar-card');
    expect(avatarCard?.textContent).toContain(PORTFOLIO_MOCK_DATA.hero.avatarName);
    expect(avatarCard?.textContent).toContain(PORTFOLIO_MOCK_DATA.hero.avatarTitle);
    const avatarImg = avatarCard?.querySelector('img') as HTMLImageElement;
    expect(avatarImg?.getAttribute('src')).toBe(PORTFOLIO_MOCK_DATA.hero.avatarUrl);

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

  it('should render Email Me scroll action to #contact and keep only Copy Address in contact card', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const emailLinks = Array.from(compiled.querySelectorAll('a[href="#contact"]')).filter((el) =>
      el.textContent?.includes('Email Me')
    );
    expect(emailLinks.length).toBeGreaterThan(0);

    const contactInfoActions = compiled.querySelector('#contact .info-actions');
    expect(contactInfoActions?.textContent).toContain('Copy Address');
    expect(contactInfoActions?.textContent).not.toContain('Email Me');

    const cvLink = compiled.querySelector(`a[href="${PORTFOLIO_MOCK_DATA.hero.cvUrl}"]`) as HTMLAnchorElement;
    expect(cvLink).toBeTruthy();
    expect(cvLink.textContent).toContain('Download CV');
    expect(cvLink.getAttribute('target')).toBe('_blank');

    const footer = compiled.querySelector('app-footer footer');
    expect(footer).toBeTruthy();
    expect(footer?.textContent).toContain(PORTFOLIO_MOCK_DATA.brandTitle);
  });

  it('should submit Contact form via Web3Forms when access key is configured', () => {
    const httpTesting = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.componentRef.setInput('contact', {
      ...PORTFOLIO_MOCK_DATA.contact,
      web3formsAccessKey: 'test-access-key-123',
    });
    fixture.componentRef.setInput('socialLinks', PORTFOLIO_MOCK_DATA.socialLinks);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    comp.contactForm.setValue({
      name: 'HR Recruiter',
      email: 'hr@example.com',
      subject: 'Backend Interview',
      message: 'We would love to schedule an interview with you.',
      botcheck: '',
    });
    comp.onSubmit();

    const req = httpTesting.expectOne('https://api.web3forms.com/submit');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.access_key).toBe('test-access-key-123');
    req.flush({ success: true });

    expect(comp.submitStatus()).toBe('success');
    httpTesting.verify();
  });
});
