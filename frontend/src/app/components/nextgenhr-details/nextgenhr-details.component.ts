import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nextgenhr-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nextgenhr-details.component.html'
})
export class NextgenhrDetailsComponent {
  readonly technologies = ['Java', 'JavaFX', 'JDBC', 'MySQL', 'Maven', 'Git'];
  readonly teamMembers = [
    { name: 'Kmar Ben Mbarek', isCurrentUser: true },
    { name: 'Emna Jridi', isCurrentUser: false },
    { name: 'Maryem Ben Abdallah', isCurrentUser: false },
    { name: 'Amine Chaouachi', isCurrentUser: false },
    { name: 'Ranim Belltif', isCurrentUser: false },
    { name: 'Mohamed Mathlouthi', isCurrentUser: false }
  ];

  readonly features = [
    { icon: 'groups', title: 'Employees', bullets: ['Add, edit, delete and view employees', 'Manage positions, hiring dates and contact details'] },
    { icon: 'event_available', title: 'Leaves', bullets: ['Record leave requests (sick, maternity, etc.)', 'Track status: pending, approved, rejected'] },
    { icon: 'contract', title: 'Contracts', bullets: ['Create and manage employee contracts', 'Track start/end dates and status'] },
    { icon: 'school', title: 'Trainings', bullets: ['Plan trainings for employees', 'Track themes, descriptions and participants'] },
    { icon: 'video_call', title: 'Meetings', bullets: ['Organize online or in-person meetings', 'Manage participants, dates and descriptions'] },
    { icon: 'apartment', title: 'Offices', bullets: ['Reserve offices for employees', 'Track availability and capacity'] },
    { icon: 'work', title: 'Job Applications', bullets: ['Record applications for job offers', 'Track submission dates and statuses'] },
    { icon: 'laptop_mac', title: 'Remote Work', bullets: ['Record remote work requests', 'Track start/end dates and reasons'] },
    { icon: 'fact_check', title: 'Tests', bullets: ['Record technical and psychotechnical test results'] }
  ];

  readonly databaseRelations = [
    { root: 'employees', related: ['leaves (conges)', 'contract', 'remote_work (teletravail)', 'tests'] },
    { root: 'office (bureau)', related: ['office_reservation'] },
    { root: 'job_offer (offreemploi)', related: ['application (candidature)'] }
  ];

  readonly standaloneTables = [
    'trainings (formations)',
    'meeting (reunion)',
    'users (utilisateurs)'
  ];
}
