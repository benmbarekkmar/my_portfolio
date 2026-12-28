import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectDetailsComponent } from './components/project-details/project-details.component';
import { NextgenhrDetailsComponent } from './components/nextgenhr-details/nextgenhr-details.component';
import { NextgenhrSymfonyDetailsComponent } from './components/nextgenhr-symfony-details/nextgenhr-symfony-details.component';
import { SkillsComponent } from './components/skills/skills.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'projects/comunik', component: ProjectDetailsComponent },
  { path: 'projects/nextgenhr', component: NextgenhrDetailsComponent },
  { path: 'projects/nextgenhr-symfony', component: NextgenhrSymfonyDetailsComponent },
  {
    path: 'projects/adaptive-learning',
    loadComponent: () => import('./components/adaptive-learning-details/adaptive-learning-details.component')
      .then(module => module.AdaptiveLearningDetailsComponent)
  },
  {
    path: 'projects/hackflow',
    loadComponent: () => import('./components/hackflow-details/hackflow-details.component')
      .then(module => module.HackflowDetailsComponent)
  },
  {
    path: 'projects/textile-cycle',
    loadComponent: () => import('./components/textile-cycle-details/textile-cycle-details.component')
      .then(module => module.TextileCycleDetailsComponent)
  },
  {
    path: 'projects/next-step',
    loadComponent: () => import('./components/next-step-details/next-step-details.component')
      .then(module => module.NextStepDetailsComponent)
  },
  {
    path: 'projects',
    loadComponent: () => import('./components/projects/projects.component')
      .then(module => module.ProjectsComponent)
  },
  { path: 'skills', component: SkillsComponent },
  { path: 'experience', component: ExperienceComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
