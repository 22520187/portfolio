import { AfterViewInit, Component, DestroyRef, inject, signal } from '@angular/core';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { ArchitectureSectionComponent } from './components/architecture-section/architecture-section.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { ExperienceSectionComponent } from './components/experience-section/experience-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { ProjectsSectionComponent } from './components/projects-section/projects-section.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { SkillsSectionComponent } from './components/skills-section/skills-section.component';
import { PORTFOLIO_MOCK_DATA } from './data/portfolio.mock';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SidebarComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    ArchitectureSectionComponent,
    ExperienceSectionComponent,
    ProjectsSectionComponent,
    SkillsSectionComponent,
    ContactSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  readonly themeService = inject(ThemeService);

  readonly data = PORTFOLIO_MOCK_DATA;
  readonly activeSection = signal<string>('home');

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = this.data.navItems.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
