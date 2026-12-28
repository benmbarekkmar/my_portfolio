import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface LabeledItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-next-step-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './next-step-details.component.html',
  styleUrl: './next-step-details.component.scss'
})
export class NextStepDetailsComponent {
  readonly repositoryUrl = 'https://github.com/benmbarekkmar/next-step-project';

  readonly technologies = ['Angular 18', 'NestJS 11', 'TypeScript', 'MongoDB', 'Mongoose', 'Chart.js'];

  readonly heroItems: LabeledItem[] = [
    { icon: 'cloud', title: 'Cloud resources', description: 'Consumption' },
    { icon: 'description', title: 'Financial offer', description: 'Excel / PDF' },
    { icon: 'receipt_long', title: 'Monthly invoice', description: 'Generation' },
    { icon: 'monitoring', title: 'Chart.js', description: 'Billing trends' },
    { icon: 'shield', title: 'Validation', description: 'Secure workflow' },
    { icon: 'currency_exchange', title: 'Currencies', description: 'TND · EUR · USD' }
  ];

  readonly features: LabeledItem[] = [
    { icon: 'apartment', title: 'Companies and projects', description: 'Management of companies and their projects (SO).' },
    { icon: 'upload_file', title: 'Financial offer import', description: 'Import Excel or PDF offers with version history.' },
    { icon: 'calendar_month', title: 'Monthly invoice', description: 'Generate invoices from the active financial offer.' },
    { icon: 'calculate', title: 'Automatic calculation', description: 'Compute line amounts and the invoice total.' },
    { icon: 'account_tree', title: 'Individual & consolidated', description: 'Invoice each SO or consolidate billing by company.' },
    { icon: 'download', title: 'PDF and Excel export', description: 'Export invoices and consolidated reports.' },
    { icon: 'warning', title: 'Anomaly detection', description: 'Detect issues between consumption and billed amounts.' },
    { icon: 'trending_up', title: 'Billing forecasts', description: 'Provide forecasts per project.' },
    { icon: 'currency_exchange', title: 'Multi-currency', description: 'Manage TND, EUR and USD.' },
    { icon: 'dashboard', title: 'Dashboard', description: 'Billed amount, active projects, pending invoices and monthly trends.' },
    { icon: 'filter_alt', title: 'Search and filters', description: 'Filter by company, SO, status and period.' },
    { icon: 'notifications', title: 'Notifications', description: 'Validation, offer change and end-of-month reminders.' },
    { icon: 'history', title: 'Audit log', description: 'Trace sensitive operations.' }
  ];

  readonly workflow = [
    'Create a company',
    'Create one or more projects (SO)',
    'Import the financial offer (Excel/PDF)',
    'Analyze resources, units, quantities and prices',
    'Generate the billing form',
    'Create the monthly invoice and reuse previous data',
    'Enter real consumption and check anomalies',
    'Validate the invoice',
    'Download the individual or consolidated invoice'
  ];

  readonly businessRules = [
    'Each SO has an independent financial offer and billing',
    'A new monthly invoice reuses the previous period’s consumption',
    'A validated invoice is locked and cannot be edited by a consultant',
    'An administrator can unlock a validated invoice for exceptional corrections',
    'An offer change affects next invoices and never the already billed history'
  ];

  readonly securityItems = [
    'JWT stored in an HTTP-only cookie',
    'Google OAuth 2.0 login',
    'Passwordless login with WebAuthn / passkeys',
    'Password reset by email',
    'Role-based access control, with Angular route guards for authentication and admin'
  ];

  readonly technologyGroups = [
    { title: 'Frontend', technologies: ['Angular 18', 'TypeScript', 'RxJS', 'Chart.js', 'Angular SSR'] },
    { title: 'Backend', technologies: ['NestJS 11', 'TypeScript', 'Express', 'Passport'] },
    { title: 'Database', technologies: ['MongoDB', 'Mongoose'] },
    { title: 'Authentication', technologies: ['JWT', 'Google OAuth 2.0', 'WebAuthn'] },
    { title: 'Documents', technologies: ['PDFKit', 'ExcelJS', 'XLSX'] },
    { title: 'Emails', technologies: ['Nodemailer'] },
    { title: 'Testing', technologies: ['Jest', 'Supertest', 'Jasmine/Karma'] }
  ];

  readonly architectureModules = [
    'auth',
    'users',
    'companies',
    'projects',
    'financial-offers',
    'invoices',
    'currency',
    'notifications',
    'audit'
  ];

  readonly deliveredModules = ['Offer import', 'Consumption tracking', 'Invoice validation', 'Export generation'];

  readonly lessons = [
    'Building a full-stack application with Angular 18, NestJS 11 and MongoDB',
    'Designing a billing workflow from offer import to invoice validation and export',
    'Generating PDF and Excel documents from the backend',
    'Implementing JWT cookie authentication, Google OAuth and role-based access control',
    'Working in a professional environment during an internship'
  ];
}
