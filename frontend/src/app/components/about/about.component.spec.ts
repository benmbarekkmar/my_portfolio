import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
  });

  it('renders the personal introduction, timeline, languages and learning focus', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Engineering student building full-stack apps and learning AI');
    expect(element.textContent).toContain('Esprit School of Engineering');
    expect(element.textContent).toContain('Arabic');
    expect(element.textContent).toContain('Vector Databases');
    expect(element.textContent).toContain('Photography · Editing · Exploring new things');
    expect(element.textContent).not.toContain('NextStep IT');
    expect(element.textContent).not.toContain('Your bachelor\'s degree and university');
    expect(element.textContent).not.toContain('Engineering Program, 4th year');
    expect(element.textContent).not.toContain('Adaptability');
    expect(element.textContent).not.toContain('A learning journey in progress');
    expect(element.textContent).not.toContain('EDUCATION & INTERNSHIPS');
    expect(element.querySelector('img[src="images/home/curly-girl-character.png"]')).not.toBeNull();
  });

  it('does not render the former fictional profile or invented metrics', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).not.toContain('Alexander Vance');
    expect(text).not.toContain('STAFF / PRINCIPAL');
    expect(text).not.toContain('UPTIME 99.999%');
    expect(text).not.toContain('Schedule Tech Jam');
  });
});
