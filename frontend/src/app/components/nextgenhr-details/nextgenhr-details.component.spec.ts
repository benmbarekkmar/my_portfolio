import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NextgenhrDetailsComponent } from './nextgenhr-details.component';

describe('NextgenhrDetailsComponent', () => {
  let fixture: ComponentFixture<NextgenhrDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextgenhrDetailsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NextgenhrDetailsComponent);
    fixture.detectChanges();
  });

  it('renders nine HR modules and twelve database tables without screenshot mockups', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.hr-feature-card').length).toBe(9);
    expect(element.querySelectorAll('.db-node').length).toBe(12);
    expect(element.querySelectorAll('img').length).toBe(0);
  });
});
