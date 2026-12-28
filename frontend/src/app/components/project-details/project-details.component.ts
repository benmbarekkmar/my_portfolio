import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss'
})
export class ProjectDetailsComponent {
  @ViewChild('galleryTrack') galleryTrack?: ElementRef<HTMLElement>;

  readonly technologies = ['Flutter', 'Dart', 'Laravel', 'MongoDB', 'REST API'];
  readonly teamMembers = ['Kmar Ben Mbarek', 'Nouha Daagi', 'Samer Arfaoui'];
  readonly heroScreens = [
    { name: 'Dashboard', image: 'images/comunik/dashboard.png' },
    { name: 'Projects list', image: 'images/comunik/projects.png' },
    { name: 'Activities', image: 'images/comunik/activity-list.png' }
  ];
  readonly features = [
    { icon: 'lock', title: 'Authentication', description: 'Secure login and logout.' },
    { icon: 'manage_accounts', title: 'Account management', description: 'Personal info, notification preferences and action history.' },
    { icon: 'folder_open', title: 'Projects management', description: 'Create, view, edit and delete projects.' },
    { icon: 'task_alt', title: 'Activities management', description: 'Create, plan and track tasks.' },
    { icon: 'confirmation_number', title: 'Tickets management', description: 'Organize hardware, software and network tickets.' },
    { icon: 'local_offer', title: 'Offers management', description: 'Manage offers in a dedicated module.' },
    { icon: 'forum', title: 'Comments', description: 'Comment on projects, activities, tickets and offers.' },
    { icon: 'dashboard', title: 'Dashboards', description: 'Dashboards for projects, activities, tickets and offers.' },
    { icon: 'search', title: 'Search and filters', description: 'Find and filter information across the app.' },
    { icon: 'notifications_active', title: 'Notifications and reminders', description: 'Receive real-time notifications and reminders.' },
    { icon: 'contrast', title: 'Personalization', description: 'Switch between dark and light mode and change language.' },
    { icon: 'sync', title: 'Data synchronization', description: 'Synchronize data between the mobile app and server.' }
  ];
  readonly modules = [
    { icon: 'folder_open', name: 'Projects' },
    { icon: 'task_alt', name: 'Activities' },
    { icon: 'confirmation_number', name: 'Tickets' },
    { icon: 'local_offer', name: 'Offers' }
  ];
  readonly galleryScreens: { name: string; image: string }[] = [
    { name: 'Login', image: 'images/comunik/login.png' },
    { name: 'Dashboard', image: 'images/comunik/dashboard.png' },
    { name: 'Projects list', image: 'images/comunik/projects.png' },
    { name: 'Activities', image: 'images/comunik/activity-list.png' },
    { name: 'Create Activity', image: 'images/comunik/create-activity.png' }
  ];

  scrollGallery(direction: -1 | 1): void {
    const track = this.galleryTrack?.nativeElement;
    if (track) {
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
    }
  }
}
