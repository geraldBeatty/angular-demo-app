/**
 * APP.TS - Root Component
 *
 * This is the root component of our Angular application. It serves as:
 * 1. The main container for the entire application
 * 2. The navigation hub with links to all demo pages
 * 3. The host for the router-outlet where page components are displayed
 *
 * Key features demonstrated:
 * - Standalone component architecture (no NgModule needed)
 * - Signal-based reactive state (title signal)
 * - Router integration (RouterOutlet directive)
 * - Component imports array (replaces NgModule imports)
 *
 * Related files:
 * - app.html: Template that defines the layout and navigation
 * - app.sass: Styles for the root component
 * - app.routes.ts: Routes that determine which components load in router-outlet
 * - All page components: Loaded dynamically based on current route
 */

import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.sass',
})
export class App {
  // Signal-based reactive state - this is Angular's new reactive primitive
  // Signals automatically track dependencies and update the UI when they change
  // This replaces the older approach of using properties with change detection
  protected readonly title = signal('Angular Demo App');

  // Navigation items for the demo pages
  // Each item corresponds to a route defined in app.routes.ts
  protected readonly navItems = [
    { path: '/home', label: 'Home', description: 'Welcome and overview' },
    { path: '/counter', label: 'Counter', description: 'Signals demo' },
    { path: '/todos', label: 'Todo List', description: 'Control flow demo' },
    { path: '/users', label: 'Users', description: 'HTTP & services demo' },
  ];
}
