import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SkillsComponent } from './skills.component';

describe('SkillsComponent', () => {
  let fixture: ComponentFixture<SkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
  });

  it('renders the existing technical domains and technologies', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Programming Languages');
    expect(text).toContain('Front-end');
    expect(text).toContain('Back-end');
    expect(text).toContain('Mobile Development');
    expect(text).toContain('Databases');
    expect(text).toContain('API & Web Services');
    expect(text).toContain('DevOps & Tools');
    expect(text).toContain('AI & LLM');
    expect(text).not.toContain('Mother tongue');
    expect(text).not.toContain('Professional / academic');
    expect(fixture.nativeElement.querySelector('.skills-hero-symbol svg')).not.toBeNull();
  });

  it('does not show the old numerical skills snapshot', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).not.toContain('SKILLS SNAPSHOT');
    expect(text).not.toContain('35 TECHNOLOGIES');
    expect(text).not.toContain('8 DOMAINS');
    expect(text).not.toContain('Adaptability');
  });
});
