import { Component, computed, input, signal } from '@angular/core';
import { ArchitectureData } from '../../models/portfolio.model';

@Component({
  selector: 'app-architecture-section',
  standalone: true,
  templateUrl: './architecture-section.component.html',
  styleUrl: './architecture-section.component.scss',
})
export class ArchitectureSectionComponent {
  readonly architecture = input.required<ArchitectureData>();
  readonly selectedPatternId = signal<string | null>(null);

  readonly activePattern = computed(() => {
    const patterns = this.architecture().patterns;
    const currentId = this.selectedPatternId();
    return patterns.find((p) => p.id === currentId) ?? patterns[0];
  });

  selectPattern(id: string): void {
    this.selectedPatternId.set(id);
  }
}
