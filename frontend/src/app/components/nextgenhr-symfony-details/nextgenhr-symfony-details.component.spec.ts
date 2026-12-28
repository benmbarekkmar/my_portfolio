import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NextgenhrSymfonyDetailsComponent } from './nextgenhr-symfony-details.component';

describe('NextgenhrSymfonyDetailsComponent', () => {
  let fixture: ComponentFixture<NextgenhrSymfonyDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextgenhrSymfonyDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NextgenhrSymfonyDetailsComponent);
    fixture.detectChanges();
  });

  it('renders the requested modules, roles, technology groups and abstract-only visuals', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.symfony-module-card').length).toBe(6);
    expect(element.querySelectorAll('.symfony-role-card').length).toBe(3);
    expect(element.querySelectorAll('.symfony-tech-card').length).toBe(7);
    expect(element.querySelectorAll('img').length).toBe(0);
    expect(element.querySelectorAll('.symfony-details-page .glass-card li').length).toBeGreaterThanOrEqual(6);
    expect(element.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).toContain('Mohamed Mathlouthi');
    expect(element.textContent).not.toContain('Add your specific contribution here');
    expect(element.textContent).toContain('Database');
  });
});
