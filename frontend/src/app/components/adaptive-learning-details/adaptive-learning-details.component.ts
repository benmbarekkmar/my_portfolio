import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TechnologyGroup {
  title: string;
  technologies: string[];
}

interface GalleryScreen {
  title: string;
  image?: string;
  placeholder?: string;
}

@Component({
  selector: 'app-adaptive-learning-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './adaptive-learning-details.component.html'
})
export class AdaptiveLearningDetailsComponent {
  @ViewChild('galleryTrack') galleryTrack?: ElementRef<HTMLElement>;

  readonly repositoryUrl = 'https://github.com/jacemShady/-Esprit-PIDEV-4Twin3--2026-TechNova.git';
  readonly technologies = ['Angular', 'NestJS', 'MongoDB', 'FastAPI', 'Ollama', 'ChromaDB', 'Tailwind CSS'];

  readonly features = [
    { icon: 'verified_user', title: 'Authentication', description: 'User authentication and role-based access.' },
    { icon: 'dashboard', title: 'Dashboards', description: 'Dedicated Student and Admin dashboards.' },
    { icon: 'psychology', title: 'Context-aware adaptation', description: 'Adapt educational content to user context.' },
    { icon: 'lightbulb', title: 'Recommendations', description: 'Personalized learning recommendations.' },
    { icon: 'analytics', title: 'Progress analytics', description: 'Progress tracking and performance analytics.' },
    { icon: 'quiz', title: 'Adaptive level test', description: 'A level test that adapts to learner progress.' },
    { icon: 'forum', title: 'AI tutor chat', description: 'RAG chatbot with real-time WebSocket communication.' },
    { icon: 'api', title: 'REST API', description: 'Secure RESTful API integration.' },
    { icon: 'devices', title: 'Responsive UI', description: 'Responsive interface design.' }
  ];

  readonly technologyGroups: TechnologyGroup[] = [
    { title: 'Frontend', technologies: ['Angular', 'TypeScript', 'Tailwind CSS'] },
    { title: 'Backend', technologies: ['NestJS', 'Node.js', 'MongoDB', 'Mongoose', 'JWT authentication', 'WebSocket'] },
    { title: 'AI Service', technologies: ['Python', 'FastAPI', 'Ollama', 'ChromaDB'] },
    { title: 'Models', technologies: ['Mistral 7B Instruct', 'Nomic Embed Text'] }
  ];

  readonly architectureData = [
    { icon: 'database', title: 'MongoDB', description: 'Users · Courses · Analytics · Level-test snapshots' },
    { icon: 'folder', title: 'User uploads', description: 'Local disk' }
  ];

  readonly aiProviders = [
    { icon: 'smart_toy', title: 'Ollama', description: 'Local language model' },
    { icon: 'library_books', title: 'ChromaDB', description: 'Course chunks for retrieval' }
  ];

  readonly teamMembers = [
    'Kmar Ben Mbarek',
    'Zeineb Ghezaeil',
    'Abir Ben Brahem',
    'Jacem Guesmi',
    'Oussema Bani'
  ];

  readonly lessons = [
    'Building a full-stack application with Angular, NestJS and MongoDB',
    'Integrating a local LLM with Ollama and a RAG pipeline with ChromaDB',
    'Designing a microservice-style architecture: NestJS API + Python FastAPI AI service',
    'Implementing JWT authentication, role-based access and real-time chat with WebSocket',
    'Working in a team of 5 with Git'
  ];

  readonly galleryScreens: GalleryScreen[] = [
    { title: 'Login', image: 'images/adaptive-learning/login.png' },
    { title: 'Student dashboard', image: 'images/adaptive-learning/student-dashboard.png' },
    { title: 'Admin dashboard', image: 'images/adaptive-learning/admin-dashboard.png' },
    { title: 'Level test', image: 'images/adaptive-learning/level-test.png' },
    { title: 'Tutor chat', image: 'images/adaptive-learning/tutor-chat.png' },
    { title: 'Analytics', image: 'images/adaptive-learning/deep-analytics.png' },
    { title: 'My courses', image: 'images/adaptive-learning/my-courses.png' },
    { title: 'Learning path', image: 'images/adaptive-learning/learning-roadmap.png' },
    { title: 'BrainRush', image: 'images/adaptive-learning/brainrush.png' }
  ];

  scrollGallery(direction: -1 | 1): void {
    const track = this.galleryTrack?.nativeElement;
    if (track) {
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
    }
  }
}
