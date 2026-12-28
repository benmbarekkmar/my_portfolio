import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly strengths = [
    { icon: 'groups', title: 'Teamwork', description: 'Contributing to shared integration projects.' },
    { icon: 'forum', title: 'Communication', description: 'Sharing progress and coordinating with teammates.' },
    { icon: 'school', title: 'Fast Learner', description: 'Learning new tools across internships and projects.' },
    { icon: 'lightbulb', title: 'Problem Solving', description: 'Working through implementation and field challenges.' },
    { icon: 'checklist', title: 'Organization', description: 'Keeping project tasks and modules structured.' }
  ];

  readonly languages = [
    { code: 'AR', name: 'Arabic', level: 'Native' },
    { code: 'FR', name: 'French', level: 'B2' },
    { code: 'EN', name: 'English', level: 'B2' }
  ];

  readonly learningTags = ['Ollama', 'LLMs', 'RAG', 'Embeddings', 'Prompt Engineering', 'Vector Databases'];
}
