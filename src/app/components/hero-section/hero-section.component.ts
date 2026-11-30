import { Component, input, signal } from '@angular/core';
import { HeroData } from '../../models/portfolio.model';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
  readonly hero = input.required<HeroData>();
  readonly copiedEmail = signal(false);

  copyEmail(): void {
    const email = this.hero().email;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        this.copiedEmail.set(true);
        setTimeout(() => this.copiedEmail.set(false), 2200);
      });
    }
  }
}
