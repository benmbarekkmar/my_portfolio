import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ProjectFilter {
  categories: string;
  keywords: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  activeFilter = 'all';
  searchQuery = '';

  private readonly projectFilters: ProjectFilter[] = [{
    categories: 'mobile',
    keywords: 'comunik flutter dart laravel mongodb rest api project task management activities tickets offers notifications dashboard'
  }, {
    categories: 'desktop backend',
    keywords: 'nextgenhr java javafx jdbc mysql maven git employees leaves contracts trainings meetings offices job applications remote work tests'
  }, {
    categories: 'web backend',
    keywords: 'nextgenhr symfony php twig doctrine orm sonata admin api platform chart.js git recruitment leave contracts meetings skills'
  }, {
    categories: 'web ai backend',
    keywords: 'context-aware adaptive learning platform angular typescript nestjs node mongodb mongoose jwt websocket python fastapi ollama chromadb mistral nomic embedding rag tutor chatbot recommendations analytics learning path level test'
  }, {
    categories: 'web ai backend',
    keywords: 'hackflow student hackathon management platform python django postgresql html css javascript gemini api teams projects submissions jury evaluations prizes render'
  }, {
    categories: 'web backend',
    keywords: 'textilecycle textile valorization platform clothing reuse donations repair transformation services circular economy laravel php blade tailwind css javascript gemini api'
  }, {
    categories: 'web backend',
    keywords: 'next step cloud billing management platform angular nestjs typescript mongodb mongoose chartjs internship excel pdf invoices consumption financial offers'
  }];

  get visibleProjectCount(): number {
    return this.projectFilters.filter((_, index) => this.isProjectVisible(index)).length;
  }

  countProjects(category: string): number {
    return this.projectFilters.filter((project) => project.categories.split(' ').includes(category)).length;
  }

  isProjectVisible(index: number): boolean {
    const project = this.projectFilters[index];
    if (!project) return false;

    const matchesFilter = this.activeFilter === 'all'
      || project.categories.split(' ').includes(this.activeFilter);
    const searchableText = `${project.categories} ${project.keywords}`.toLowerCase();
    const matchesSearch = !this.searchQuery || searchableText.includes(this.searchQuery);

    return matchesFilter && matchesSearch;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  clearSearch(): void {
    this.searchQuery = '';
  }

  resetFilters(): void {
    this.activeFilter = 'all';
    this.searchQuery = '';
  }
}
