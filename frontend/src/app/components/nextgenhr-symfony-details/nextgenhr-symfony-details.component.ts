import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TechGroup {
  title: string;
  technologies: string[];
}

@Component({
  selector: 'app-nextgenhr-symfony-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nextgenhr-symfony-details.component.html'
})
export class NextgenhrSymfonyDetailsComponent {
  readonly repositoryUrl = 'https://github.com/emna-jridi/pi-symfony';
  readonly technologies = ['Symfony', 'PHP', 'Twig', 'Doctrine ORM', 'Sonata Admin', 'API Platform', 'Chart.js', 'Git'];
  readonly teamMembers = [
    { name: 'Kmar Ben Mbarek', isCurrentUser: true },
    { name: 'Emna Jridi', isCurrentUser: false },
    { name: 'Maryem Ben Abdallah', isCurrentUser: false },
    { name: 'Amine Chaouachi', isCurrentUser: false },
    { name: 'Ranim Belltif', isCurrentUser: false },
    { name: 'Mohamed Mathlouthi', isCurrentUser: false }
  ];

  readonly problems = [
    { icon: 'groups', text: 'Complex management of employees across different departments' },
    { icon: 'person_search', text: 'Planning of recruitments and tracking of candidates' },
    { icon: 'event_repeat', text: 'Automation of leave and meeting follow-up' },
    { icon: 'monitoring', text: 'Continuous evaluation of skills' }
  ];

  readonly modules = [
    { icon: 'admin_panel_settings', title: 'User', bullets: ['Authentication, registration and roles (HR, Employee, Candidate)', 'Password reset', 'Account activation / deactivation'] },
    { icon: 'person_search', title: 'Recruitment', bullets: ['Job offers management', 'Applications, technical tests and results tracking'] },
    { icon: 'contract', title: 'Contract & Service', bullets: ['Contract creation', 'Services management and employee assignment'] },
    { icon: 'event_available', title: 'Leave', bullets: ['Leave requests by employees', 'Validation by an HR manager'] },
    { icon: 'video_call', title: 'Meeting', bullets: ['Planning and organizing team meetings', 'Room reservation'] },
    { icon: 'monitoring', title: 'Skills Management', bullets: ['Evaluation of technical skills', 'Performance tracking', 'Trainings management'] }
  ];

  readonly roles = [
    { icon: 'badge', title: 'HR', description: 'Manages job offers, contracts and services, and validates leave requests.' },
    { icon: 'person', title: 'Employee', description: 'Requests leave, takes part in meetings and follows skills evaluation and trainings.' },
    { icon: 'work', title: 'Candidate', description: 'Applies to job offers and takes technical tests.' }
  ];

  readonly technologyGroups: TechGroup[] = [
    { title: 'Core', technologies: ['Symfony 6.4', 'PHP', 'Twig', 'Doctrine ORM', 'Doctrine Migrations'] },
    { title: 'Security & Authentication', technologies: ['Symfony Security', 'Google OAuth2 login', 'reCAPTCHA', 'Role-based access: HR, Employee, Candidate'] },
    { title: 'Admin & API', technologies: ['Sonata Admin (back-office)', 'API Platform'] },
    { title: 'Frontend', technologies: ['Twig', 'AssetMapper', 'Stimulus', 'Turbo', 'Chart.js (dashboards and statistics)'] },
    { title: 'Communication', technologies: ['Symfony Mailer (Gmail)', 'Notifier', 'Messenger'] },
    { title: 'Utilities', technologies: ['KnpPaginator (pagination)', 'KnpMenu (navigation menus)', 'KnpSnappy (PDF export)', 'QR Code generation', 'Symfony Validator', 'Translation'] },
    { title: 'Quality', technologies: ['PHPUnit (testing)', 'Monolog (logging)'] }
  ];

  readonly architectureSideNodes = [
    { icon: 'admin_panel_settings', title: 'Sonata Admin', subtitle: 'Back-office' },
    { icon: 'api', title: 'API Platform', subtitle: 'API' },
    { icon: 'verified_user', title: 'Google OAuth2', subtitle: '+ reCAPTCHA' },
    { icon: 'mail', title: 'Mailer / Notifier', subtitle: 'Communication' },
    { icon: 'picture_as_pdf', title: 'PDF export', subtitle: '+ QR Code' }
  ];

  readonly lessons = [
    'Building a modular web application with Symfony 6.4 and Doctrine ORM',
    'Handling authentication (including Google OAuth2), roles and access control',
    'Building an admin back-office with Sonata Admin and dashboards with Chart.js',
    'Generating PDF exports and sending email notifications',
    'Working in a team with Git'
  ];
}
