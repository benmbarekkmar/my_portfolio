import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface HackflowTechnologyGroup {
  title: string;
  technologies: string[];
}

@Component({
  selector: 'app-hackflow-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hackflow-details.component.html'
})
export class HackflowDetailsComponent {
  @ViewChild('galleryTrack') galleryTrack?: ElementRef<HTMLElement>;

  readonly repositoryUrl = 'https://github.com/benmbarekkmar/CodeStorm';
  readonly technologies = ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Gemini API'];

  readonly heroIcons = [
    { icon: 'emoji_events', label: 'Hackathons', className: 'hackflow-tile-trophy' },
    { icon: 'groups', label: 'Teams', className: 'hackflow-tile-team' },
    { icon: 'code', label: 'Projects', className: 'hackflow-tile-code' },
    { icon: 'gavel', label: 'Jury', className: 'hackflow-tile-jury' },
    { icon: 'star', label: 'Evaluation', className: 'hackflow-tile-rating' },
    { icon: 'military_tech', label: 'Prizes', className: 'hackflow-tile-medal' },
    { icon: 'calendar_month', label: 'Events', className: 'hackflow-tile-calendar' },
    { icon: 'memory', label: 'AI analysis', className: 'hackflow-tile-ai' }
  ];

  readonly features = [
    { icon: 'event_available', title: 'Hackathons and challenges', description: 'Manage hackathons, dates and challenges.' },
    { icon: 'groups', title: 'Team management', description: 'Create teams, manage memberships, invitations and members.' },
    { icon: 'code', title: 'Project submissions', description: 'Manage descriptions, technologies, GitHub repositories and submissions.' },
    { icon: 'fact_check', title: 'Jury evaluations', description: 'Evaluate by criteria with scores and comments.' },
    { icon: 'emoji_events', title: 'Prizes and ranking', description: 'Manage prize categories, ranking calculation and prize attribution.' },
    { icon: 'folder_open', title: 'Resources', description: 'Manage and consult resources.' },
    { icon: 'admin_panel_settings', title: 'Authentication and access', description: 'Authentication and role-based access control.' },
    { icon: 'psychology', title: 'AI-assisted analysis', description: 'Generate project analysis reports.' },
    { icon: 'dashboard', title: 'Dashboards', description: 'Track information based on permissions.' }
  ];

  readonly roles = [
    { icon: 'person', title: 'Participant', description: 'Browses hackathons, joins or creates a team, submits a project and views authorized information.' },
    { icon: 'settings_account_box', title: 'Organizer', description: 'Manages the hackathons in their scope and follows authorized teams, projects and analyses.' },
    { icon: 'gavel', title: 'Jury', description: 'Views accessible projects, performs evaluations and uses the complementary information available.' }
  ];

  readonly modules = [
    { icon: 'lock', title: 'Authentication', description: 'Accounts, login and role control' },
    { icon: 'event', title: 'Hackathons', description: 'Events, dates, challenges and registrations' },
    { icon: 'groups', title: 'Teams', description: 'Creation, membership, invitations and members' },
    { icon: 'code', title: 'Projects', description: 'Description, technologies, repository and submission' },
    { icon: 'fact_check', title: 'Evaluations', description: 'Criteria, scores, comments and follow-up' },
    { icon: 'emoji_events', title: 'Prizes', description: 'Categories, ranking and attributions' },
    { icon: 'folder_open', title: 'Resources', description: 'Useful resources for participants' },
    { icon: 'psychology', title: 'AI Analyses', description: 'Reports and suggestions to assist evaluation' }
  ];

  readonly technologyGroups: HackflowTechnologyGroup[] = [
    { title: 'Backend', technologies: ['Python 3.11', 'Django 5.2'] },
    { title: 'Database', technologies: ['PostgreSQL'] },
    { title: 'Frontend', technologies: ['HTML', 'CSS', 'JavaScript'] },
    { title: 'AI', technologies: ['Gemini API'] },
    { title: 'Deployment', technologies: ['Render'] }
  ];

  readonly architectureModules = ['accounts', 'hackathons', 'teams', 'projects', 'evaluations', 'prizes', 'resources', 'analyses'];
  readonly teamMembers = ['Kmar Ben Mbarek', 'Zeineb Ghezaeil', 'Abir Ben Brahem', 'Jacem Guesmi', 'Oussema Bani'];
  readonly lessons = [
    'Building a multi-module web application with Django and PostgreSQL',
    'Designing role-based access control enforced on the server side',
    'Integrating an AI API (Gemini) as a decision-support tool',
    'Deploying a web application on Render',
    'Working in a team of 5, with one module per member'
  ];
  readonly screenshots = [
    { title: 'Organizer dashboard', image: 'images/hackflow/organizer-dashboard.png' },
    { title: 'Hackathons', image: 'images/hackflow/organizer-hackathons.png' },
    { title: 'Participant projects', image: 'images/hackflow/participant-projects.png' },
    { title: 'AI analyses', image: 'images/hackflow/organizer-ai-analyses.png' },
    { title: 'AI analysis report', image: 'images/hackflow/ai-analysis-report.png' },
    { title: 'Jury prizes', image: 'images/hackflow/jury-prizes.png' }
  ];

  scrollGallery(direction: -1 | 1): void {
    const track = this.galleryTrack?.nativeElement;
    if (track) {
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
    }
  }
}
