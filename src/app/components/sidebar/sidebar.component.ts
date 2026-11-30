import { Component, inject, input, signal } from '@angular/core';
import { NavItem, SocialLink } from '../../models/portfolio.model';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly themeService = inject(ThemeService);

  readonly brandTitle = input.required<string>();
  readonly navItems = input.required<NavItem[]>();
  readonly socialLinks = input.required<SocialLink[]>();
  readonly activeSection = input<string>('home');

  readonly isMobileOpen = signal(false);

  toggleMobileMenu(): void {
    this.isMobileOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.isMobileOpen.set(false);
  }
}
