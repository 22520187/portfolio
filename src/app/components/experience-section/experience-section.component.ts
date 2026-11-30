import { Component, input } from '@angular/core';
import { ExperienceData } from '../../models/portfolio.model';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss',
})
export class ExperienceSectionComponent {
  readonly experience = input.required<ExperienceData>();
}
