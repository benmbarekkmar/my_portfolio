import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NextStepDetailsComponent } from './next-step-details.component';

describe('NextStepDetailsComponent', () => {
  let fixture: ComponentFixture<NextStepDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextStepDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NextStepDetailsComponent);
    fixture.detectChanges();
  });

  it('renders the NextStep overview, workflow, features and architecture', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Next Step: Cloud Billing Management Platform');
    expect(element.textContent).toContain('Jul — Sep 2026');
    expect(element.textContent).toContain('Create a company');
    expect(element.textContent).toContain('Anomaly detection');
    expect(element.textContent).toContain('Passwordless login with WebAuthn / passkeys');
    expect(element.textContent).toContain('NestJS 11 API');
  });

  it('links to GitHub and loops the next-project navigation', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('a[href="https://github.com/benmbarekkmar/next-step-project"]')).not.toBeNull();
    expect(element.querySelector('a[routerLink="/projects/comunik"]')?.textContent).toContain('Next Project');
    expect(element.querySelector('a[routerLink="/projects"]')?.textContent).toContain('Back to Projects');
    expect(element.textContent).not.toContain('Live Demo');
  });
});
