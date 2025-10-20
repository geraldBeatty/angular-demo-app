/**
 * HOME.COMPONENT.TS - Home Page Component
 *
 * This component serves as the welcome page for our Angular demo application.
 * It provides an overview of the application and explains what features are
 * demonstrated in each section.
 *
 * Key features demonstrated:
 * - Basic component structure with standalone architecture
 * - Signal-based reactive state
 * - Template interpolation and property binding
 * - Component lifecycle (OnInit)
 * - Simple data binding and display
 *
 * Related files:
 * - home.component.html: Template that displays the welcome content
 * - home.component.sass: Styles specific to this component
 * - app.routes.ts: Route configuration that loads this component
 * - app.html: Contains router-outlet where this component is displayed
 */

import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.sass',
})
export class HomeComponent implements OnInit {
  // Signal-based reactive state - Angular's new reactive primitive
  // This automatically updates the UI when the value changes
  protected readonly welcomeMessage = signal('Welcome to the Angular Demo App!');

  // Static data about the demo features
  // In a real app, this might come from a service or API
  protected readonly features = [
    {
      title: 'Counter Demo',
      description: 'Learn about Angular Signals - the new reactive primitive for state management',
      route: '/counter',
      icon: '🔢',
      features: ['Signals', 'Computed values', 'Effects', 'Reactive state'],
    },
    {
      title: 'Todo List',
      description: 'Explore the new control flow syntax and form handling',
      route: '/todos',
      icon: '✅',
      features: ['@for, @if, @empty', 'Two-way binding', 'Template refs', 'Array manipulation'],
    },
    {
      title: 'Users API',
      description: 'See how to work with HTTP services and observables',
      route: '/users',
      icon: '👥',
      features: ['HttpClient', 'Observables', 'Async pipe', 'Dependency injection'],
    },
  ];

  // Component lifecycle hook - called after component initialization
  // This is where you would typically load data from services
  ngOnInit(): void {
    console.log('Home component initialized');
    // In a real app, you might load data here:
    // this.loadWelcomeData();
  }

  // Example method that could be called from the template
  // This demonstrates how to interact with signals
  protected updateWelcomeMessage(): void {
    this.welcomeMessage.set('Thanks for exploring Angular! 🚀');
  }
}
