import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  readonly fullHeading = 'Software Engineering Student';
  typedHeading = '';
  private typingTimer?: number;

  ngOnInit(): void {
    let index = 0;
    this.typingTimer = window.setInterval(() => {
      index += 1;
      this.typedHeading = this.fullHeading.slice(0, index);
      if (index >= this.fullHeading.length && this.typingTimer) {
        window.clearInterval(this.typingTimer);
        this.typingTimer = undefined;
      }
    }, 55);
  }

  ngOnDestroy(): void {
    if (this.typingTimer) window.clearInterval(this.typingTimer);
  }
}
