import { Component, input, signal } from '@angular/core';
import { SkillsData } from '../../models/portfolio.model';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss',
})
export class SkillsSectionComponent {
  readonly skills = input.required<SkillsData>();
  readonly activeSkillId = signal<string | null>(null);

  toggleSkill(id: string): void {
    this.activeSkillId.update((current) => (current === id ? null : id));
  }
}
