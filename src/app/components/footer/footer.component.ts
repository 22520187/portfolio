import { Component, input } from '@angular/core';
import { ContactData, HeroData, NavItem, SocialLink } from '../../models/portfolio.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly brandTitle = input.required<string>();
  readonly hero = input.required<HeroData>();
  readonly navItems = input.required<NavItem[]>();
  readonly socialLinks = input.required<SocialLink[]>();
  readonly contact = input.required<ContactData>();
  readonly currentYear = new Date().getFullYear();
}
