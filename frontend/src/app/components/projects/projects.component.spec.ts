import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters the Comunik project by category and technology', () => {
    component.setFilter('mobile');
    component.searchQuery = 'laravel';
    expect(component.isProjectVisible(0)).toBeTrue();

    component.searchQuery = 'angular';
    expect(component.isProjectVisible(0)).toBeFalse();
  });

  it('shows projects in their category filters', () => {
    expect(component.countProjects('mobile')).toBe(1);
    expect(component.countProjects('desktop')).toBe(1);
    expect(component.countProjects('web')).toBe(5);
    expect(component.countProjects('backend')).toBe(6);
    expect(component.countProjects('ai')).toBe(2);

    component.setFilter('desktop');
    expect(component.isProjectVisible(1)).toBeTrue();
    expect(component.isProjectVisible(0)).toBeFalse();

    component.setFilter('backend');
    expect(component.isProjectVisible(1)).toBeTrue();
    expect(component.isProjectVisible(2)).toBeTrue();
    expect(component.isProjectVisible(3)).toBeTrue();

    component.setFilter('web');
    expect(component.isProjectVisible(2)).toBeTrue();
    expect(component.isProjectVisible(1)).toBeFalse();
    expect(component.isProjectVisible(3)).toBeTrue();
    expect(component.isProjectVisible(5)).toBeTrue();

    component.setFilter('ai');
    expect(component.isProjectVisible(3)).toBeTrue();
    expect(component.isProjectVisible(4)).toBeTrue();
    expect(component.isProjectVisible(2)).toBeFalse();

    component.setFilter('backend');
    component.searchQuery = 'django';
    expect(component.isProjectVisible(4)).toBeTrue();
    expect(component.isProjectVisible(3)).toBeFalse();
  });

  it('shows the adaptive learning project lead designation in its meta line', () => {
    const projectCard = fixture.nativeElement.querySelector('.adaptive-learning-project-card') as HTMLElement;

    expect(projectCard.textContent).toContain('PIDEV');
    expect(projectCard.textContent).toContain('Esprit School of Engineering');
    expect(projectCard.textContent).toContain('2025–2026');
    expect(projectCard.textContent).toContain('Team of 5');
    expect(projectCard.textContent).not.toContain('Module Lead');
  });

  it('shows the Symfony project in both Web and Backend filters', () => {
    component.setFilter('web');
    expect(component.isProjectVisible(2)).toBeTrue();

    component.setFilter('backend');
    expect(component.isProjectVisible(2)).toBeTrue();
    expect(component.isProjectVisible(1)).toBeTrue();
  });

  it('shows HackFlow as an AI, web and backend project with the requested GitHub link', () => {
    const projectCard = fixture.nativeElement.querySelector('.hackflow-project-card') as HTMLElement;

    expect(projectCard.textContent).toContain('HackFlow: Student Hackathon Management Platform');
    expect(projectCard.textContent).toContain('Team of 5');
    expect(projectCard.querySelector('a[href="https://github.com/benmbarekkmar/CodeStorm"]')).not.toBeNull();
    expect(projectCard.querySelector('a[routerLink="/projects/hackflow"]')).not.toBeNull();
    expect(projectCard.querySelector('.hackflow-cover-shot img')?.getAttribute('src')).toContain('organizer-dashboard.png');
  });

  it('lists TexTileCycle under Web and Backend with its details link and GitHub action', () => {
    const projectCard = fixture.nativeElement.querySelector('.textile-cycle-project-card') as HTMLElement;

    expect(projectCard.textContent).toContain('TexTileCycle: Textile Valorization Platform');
    expect(projectCard.textContent).toContain('Circular Economy');
    expect(projectCard.querySelector('a[routerLink="/projects/textile-cycle"]')).not.toBeNull();
    expect(projectCard.querySelector('a[href="https://github.com/jacemShady/Esprit_5Twin3_TechNova.git"]')).not.toBeNull();
    expect(projectCard.querySelector('img')?.getAttribute('src')).toBe('images/textile-cycle/home.png');

    component.setFilter('web');
    expect(component.isProjectVisible(5)).toBeTrue();
    component.setFilter('backend');
    expect(component.isProjectVisible(5)).toBeTrue();
  });

  it('lists Next Step under Web and Backend with the internship details and GitHub link', () => {
    const projectCard = fixture.nativeElement.querySelector('.next-step-project-card') as HTMLElement;

    expect(projectCard.textContent).toContain('Next Step: Cloud Billing Management Platform');
    expect(projectCard.textContent).toContain('INTERNSHIP PROJECT');
    expect(projectCard.textContent).toContain('Jul — Sep 2026');
    expect(projectCard.querySelector('a[routerLink="/projects/next-step"]')).not.toBeNull();
    expect(projectCard.querySelector('a[href="https://github.com/benmbarekkmar/next-step-project"]')).not.toBeNull();

    component.setFilter('web');
    expect(component.isProjectVisible(6)).toBeTrue();
    component.setFilter('backend');
    expect(component.isProjectVisible(6)).toBeTrue();
  });
});
