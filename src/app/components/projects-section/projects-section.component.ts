import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { ProjectsData } from '../../models/portfolio.model';

type CategoryFilter = 'All' | 'Full Stack' | 'Backend' | 'Frontend';

@Component({
  selector: 'app-projects-section',
  standalone: true,
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
})
export class ProjectsSectionComponent {
  readonly projects = input.required<ProjectsData>();
  readonly trackRef = viewChild<ElementRef<HTMLDivElement>>('projectTrack');

  readonly filters: CategoryFilter[] = ['All', 'Full Stack', 'Backend', 'Frontend'];
  readonly selectedCategory = signal<CategoryFilter>('All');

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const items = this.projects().items;
    return category === 'All' ? items : items.filter((item) => item.category === category);
  });

  setCategory(category: CategoryFilter): void {
    this.selectedCategory.set(category);
    const el = this.trackRef()?.nativeElement;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }

  scrollTrack(direction: -1 | 1): void {
    const track = this.trackRef()?.nativeElement;
    if (!track) return;
    const firstSlide = track.querySelector<HTMLElement>('.project-slide');
    const step = firstSlide ? firstSlide.getBoundingClientRect().width + 24 : 400;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }
}
