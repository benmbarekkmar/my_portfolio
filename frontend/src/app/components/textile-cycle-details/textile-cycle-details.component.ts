import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface GalleryScreen {
  title: string;
  image: string;
}

@Component({
  selector: 'app-textile-cycle-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './textile-cycle-details.component.html',
  styleUrls: [
    './textile-cycle-details.component.scss',
    './textile-cycle-details-visual.component.scss',
    './textile-cycle-details-cards.component.scss',
    './textile-cycle-details-architecture.component.scss'
  ]
})
export class TextileCycleDetailsComponent {
  readonly technologies = ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'JavaScript', 'Gemini API'];

  readonly features = [
    { icon: 'checkroom', title: 'Clothing Reuse', description: 'Give clothes a second life through reuse' },
    { icon: 'volunteer_activism', title: 'Donation Management', description: 'Manage textile donations' },
    { icon: 'design_services', title: 'Repair & Transformation Booking', description: 'Reserve repair and transformation services' }
  ];

  readonly highlights = [
    { icon: 'database', title: 'CRUD management of entities' },
    { icon: 'hub', title: 'Relationships between entities' },
    { icon: 'science', title: 'Factories and Seeders for test data' },
    { icon: 'code', title: 'Blade templating with Laravel 12' },
    { icon: 'devices', title: 'Tailwind CSS responsive interface' },
    { icon: 'auto_awesome', title: 'Gemini API integration' }
  ];

  readonly technologyGroups = [
    { title: 'Backend', technologies: ['PHP', 'Laravel 12'] },
    { title: 'Templating', technologies: ['Blade'] },
    { title: 'Frontend', technologies: ['Tailwind CSS', 'JavaScript'] },
    { title: 'AI', technologies: ['Gemini API'] }
  ];

  readonly teamMembers = ['Kmar Ben Mbarek', 'Zeineb Ghezaeil', 'Abir Ben Brahem', 'Jacem Guesmi', 'Oussema Bani'];

  readonly lessons = [
    'Building a web application with Laravel 12 and Blade',
    'Designing CRUD operations and relationships between entities',
    'Generating test data with Factories and Seeders',
    'Building a responsive interface with Tailwind CSS',
    'Integrating the Gemini API into a web application',
    'Working in a team'
  ];

  readonly galleryScreens: GalleryScreen[] = [
    { title: 'Home', image: 'images/textile-cycle/home.png' },
    { title: 'Login', image: 'images/textile-cycle/login.png' },
    { title: 'Sign up', image: 'images/textile-cycle/sign-up.png' },
    { title: 'Clothing catalogue', image: 'images/textile-cycle/clothing-catalogue.png' },
    { title: 'Workshops', image: 'images/textile-cycle/workshops.png' },
    { title: 'Associations', image: 'images/textile-cycle/associations.png' },
    { title: 'Transformations', image: 'images/textile-cycle/transformations.png' },
    { title: 'Services', image: 'images/textile-cycle/services.png' },
    { title: 'Admin dashboard', image: 'images/textile-cycle/admin-dashboard.png' }
  ];
}
