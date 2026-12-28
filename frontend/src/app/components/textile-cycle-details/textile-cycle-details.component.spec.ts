import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TextileCycleDetailsComponent } from './textile-cycle-details.component';

describe('TextileCycleDetailsComponent', () => {
  let fixture: ComponentFixture<TextileCycleDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextileCycleDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(TextileCycleDetailsComponent);
    fixture.detectChanges();
  });

  it('renders the requested functions, technology groups, architecture and role details', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.textile-feature-card').length).toBe(3);
    expect(element.querySelectorAll('.textile-highlight-card').length).toBe(6);
    expect(element.querySelectorAll('.textile-stack-card').length).toBe(4);
    expect(element.querySelectorAll('.textile-gallery-item img').length).toBe(9);
    expect(element.textContent).toContain('Add your specific contribution here');
    expect(element.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).toContain('Zeineb Ghezaeil');
    expect(element.textContent).toContain('Abir Ben Brahem');
    expect(element.textContent).toContain('Jacem Guesmi');
    expect(element.textContent).toContain('Oussema Bani');
    expect(element.textContent).toContain('Laravel MVC web architecture with Blade views, entity relationships, Factories and Seeders.');
    expect(element.textContent).toContain('Give clothes a second life through reuse');
    expect(element.textContent).toContain('Gemini API');
  });

  it('omits a live demo and loops the next-project link to the first project', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).not.toContain('Live Demo');
    expect(element.querySelector('a[routerLink="/projects/comunik"]')?.textContent).toContain('Next Project');
    expect(element.querySelector('a[routerLink="/projects"]')?.textContent).toContain('Back to Projects');
  });
});
