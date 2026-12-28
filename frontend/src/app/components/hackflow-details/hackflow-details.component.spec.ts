import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HackflowDetailsComponent } from './hackflow-details.component';

describe('HackflowDetailsComponent', () => {
  let fixture: ComponentFixture<HackflowDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HackflowDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(HackflowDetailsComponent);
    fixture.detectChanges();
  });

  it('renders the requested modules, roles, AI safeguards, team and replaceable screenshot slots', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.hackflow-feature-card').length).toBe(9);
    expect(element.querySelectorAll('.hackflow-role-card').length).toBe(3);
    expect(element.querySelectorAll('.hackflow-module-card').length).toBe(8);
    expect(element.querySelectorAll('.hackflow-tech-card').length).toBe(5);
    expect(element.querySelectorAll('.hackflow-gallery-item img').length).toBe(6);
    expect(element.querySelectorAll('.hackflow-browser-placeholder').length).toBe(0);
    expect(element.textContent).toContain('Gemini API');
    expect(element.textContent).toContain('It never automatically changes jury scores or publishes rankings.');
    expect(element.textContent).toContain('Failures are shown as errors, never as successful analyses.');
    expect(element.textContent).toContain('Permissions are enforced server-side, not only in the interface.');
    expect(element.textContent).not.toContain('Add your specific contribution here');
    expect(element.textContent).not.toContain('My role');
    expect(element.textContent).not.toContain('5 Contributors');
    expect(element.textContent).not.toContain('8 Modules');
    expect(element.textContent).not.toContain('3 User Roles');
    expect(element.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).toContain('Oussema Bani');
    expect(element.querySelector('a[href="https://github.com/benmbarekkmar/CodeStorm"]')).not.toBeNull();
    expect(element.querySelectorAll('.hackflow-gallery-item img')[0].getAttribute('src')).toContain('organizer-dashboard.png');
    expect(element.textContent).not.toContain('Live Demo');
  });
});
