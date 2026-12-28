import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdaptiveLearningDetailsComponent } from './adaptive-learning-details.component';

describe('AdaptiveLearningDetailsComponent', () => {
  let fixture: ComponentFixture<AdaptiveLearningDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdaptiveLearningDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AdaptiveLearningDetailsComponent);
    fixture.detectChanges();
  });

  it('renders the requested content and uses real captures or explicit placeholders', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.adaptive-feature-card').length).toBe(9);
    expect(element.querySelectorAll('.adaptive-stack-card').length).toBe(4);
    expect(element.querySelectorAll('.adaptive-gallery-item').length).toBe(9);
    expect(element.querySelectorAll('.adaptive-gallery-item img').length).toBe(9);
    expect(element.querySelectorAll('.browser-placeholder').length).toBe(0);
    expect(element.textContent).toContain('ChromaDB');
    expect(element.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).toContain('Zeineb Ghezaeil');
    expect(element.textContent).toContain('Abir Ben Brahem');
    expect(element.textContent).toContain('Jacem Guesmi');
    expect(element.textContent).toContain('Oussema Bani');
    expect(element.textContent).toContain('Module Lead: Adaptive Learning & Content Management');
    expect(element.textContent).toContain('Adaptive Learning & Content Management');
    expect(element.textContent).not.toContain('Add your specific contribution here');
    expect(element.querySelector('.adaptive-hero-chat img')?.getAttribute('src')).toContain('tutor-chat.png');
    expect(Array.from(element.querySelectorAll('.adaptive-gallery-item')).some((item) => item.textContent?.includes('Recommendations'))).toBeFalse();

    const roleSection = Array.from(element.querySelectorAll('section'))
      .find((section) => section.textContent?.includes('06 // MY ROLE & PROCESS'));
    expect(roleSection?.textContent).not.toContain('Team 4Twin3');
    expect(roleSection?.textContent).not.toContain('Built by a team of 5 students');
    expect(roleSection?.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).not.toContain('07 // TEAM');
    expect(roleSection?.textContent?.indexOf('Kmar Ben Mbarek')).toBeLessThan(roleSection?.textContent?.indexOf('5 Contributors') ?? -1);
    expect(Array.from(roleSection?.querySelectorAll('.stat-chip') ?? []).map((chip) => chip.textContent?.trim()))
      .not.toContain('Module Lead');
  });
});
