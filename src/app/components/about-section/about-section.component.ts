import { Component, input } from '@angular/core';
import { AboutData } from '../../models/portfolio.model';

@Component({
  selector: 'app-about-section',
  standalone: true,
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
})
export class AboutSectionComponent {
  readonly about = input.required<AboutData>();
}
