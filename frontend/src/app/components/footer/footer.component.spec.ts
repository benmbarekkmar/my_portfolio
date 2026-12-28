import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
  });

  it('renders the portfolio CTA, navigation, featured projects and placeholder contact links', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Kmar Ben Mbarek');
    expect(element.textContent).toContain('FEATURED PROJECTS');
    expect(element.querySelector('a[routerLink="/projects/next-step"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://github.com/benmbarekkmar"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://linkedin.com/in/kmar-ben-mbarek"]')).not.toBeNull();
    expect(element.querySelector('a[href="mailto:kmarb.mbarek@gmail.com"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Alexander Vance');
    expect(element.textContent).not.toContain('All Subsystems Operational');
  });
});
