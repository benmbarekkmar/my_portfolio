import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SkillCategory {
  icon: string;
  title: string;
  description: string;
  technologies: string[];
  detailLabel: string;
  detail: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  readonly categories: SkillCategory[] = [
    {
      icon: 'code',
      title: 'Programming Languages',
      description: 'Solid foundations in low-level and high-level languages, from systems programming to web and enterprise development.',
      technologies: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'C#'],
      detailLabel: 'Focus',
      detail: 'Problem Solving & OOP'
    },
    {
      icon: 'web',
      title: 'Front-end',
      description: 'Responsive and modern user interfaces built with component-based frameworks.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'React'],
      detailLabel: 'Main framework',
      detail: 'Angular'
    },
    {
      icon: 'memory',
      title: 'Back-end',
      description: 'Server-side applications and REST services built with popular frameworks.',
      technologies: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'Spring Boot', 'Django'],
      detailLabel: 'Main framework',
      detail: 'NestJS'
    },
    {
      icon: 'smartphone',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications.',
      technologies: ['Java (Android Studio)', 'Flutter', 'FlutterFlow'],
      detailLabel: 'Approach',
      detail: 'Native & Cross-platform'
    },
    {
      icon: 'database',
      title: 'Databases',
      description: 'Relational and NoSQL databases, from schema design to queries and procedures.',
      technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'SQL', 'PL/SQL'],
      detailLabel: 'Paradigms',
      detail: 'Relational + NoSQL'
    },
    {
      icon: 'api',
      title: 'API & Web Services',
      description: 'Design and consumption of APIs to connect front-end, back-end and mobile apps.',
      technologies: ['REST API', 'GraphQL'],
      detailLabel: 'Style',
      detail: 'REST & GraphQL'
    },
    {
      icon: 'cloud_sync',
      title: 'DevOps & Tools',
      description: 'Version control, containerization and automated workflows for cleaner delivery.',
      technologies: ['Git', 'GitHub', 'Docker', 'CI/CD'],
      detailLabel: 'Workflow',
      detail: 'Git + CI/CD'
    },
    {
      icon: 'psychology',
      title: 'AI & LLM',
      description: 'Working with large language models and retrieval-based pipelines, including local models.',
      technologies: ['Ollama', 'LLMs', 'RAG', 'Prompt Engineering'],
      detailLabel: 'Focus',
      detail: 'LLM Apps & RAG'
    }
  ];

  readonly softSkills = [
    { icon: 'groups', title: 'Teamwork', description: 'Collaborating inside teams during my internships.' },
    { icon: 'forum', title: 'Communication', description: 'Clear exchange with teammates, supervisors and clients.' },
    { icon: 'bolt', title: 'Fast Learner', description: 'Quickly adapting to new technologies and environments.' },
    { icon: 'extension', title: 'Problem Solving', description: 'Breaking down technical problems and finding practical solutions.' },
    { icon: 'event_available', title: 'Organization', description: 'Task tracking and project follow-up.' }
  ];

  readonly learningAreas = [
    {
      mark: 'OL',
      title: 'Ollama & Local LLMs',
      description: 'Running and testing language models locally.',
      tags: 'Ollama · LLMs',
      className: 'local-models'
    },
    {
      mark: 'RG',
      title: 'RAG Pipelines',
      description: 'Building AI apps that answer from custom data.',
      tags: 'RAG · Embeddings',
      className: 'rag'
    },
    {
      mark: 'AI',
      title: 'AI Engineering',
      description: 'Learning how to design, evaluate and ship LLM-based applications.',
      tags: 'Prompt Engineering · Vector Databases · LLM Apps',
      className: 'ai-engineering'
    }
  ];
}
