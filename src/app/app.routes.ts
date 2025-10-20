/**
 * APP.ROUTES.TS - Route Configuration
 *
 * This file defines all the routes for our Angular application.
 * Each route maps a URL path to a component that should be displayed.
 *
 * Route structure:
 * - path: The URL path (e.g., '/home', '/counter')
 * - component: The component to load for that route
 * - title: The page title (shown in browser tab)
 *
 * Related files:
 * - app.config.ts: Uses these routes with provideRouter()
 * - All page components: Referenced in the component property
 * - app.html: Contains <router-outlet> where components are displayed
 */

import { Routes } from '@angular/router';

// Route definitions array
// Each object represents a route in our application
export const routes: Routes = [
  // Default route - redirects to home when user visits root URL
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },

  // Home page route
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Angular Demo - Home',
  },

  // Counter page route - demonstrates signals
  {
    path: 'counter',
    loadComponent: () =>
      import('./pages/counter/counter.component').then((m) => m.CounterComponent),
    title: 'Angular Demo - Counter',
  },

  // Todo list page route - demonstrates new control flow
  {
    path: 'todos',
    loadComponent: () =>
      import('./pages/todo-list/todo-list.component').then((m) => m.TodoListComponent),
    title: 'Angular Demo - Todo List',
  },

  // Users page route - demonstrates HTTP calls and services
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users.component').then((m) => m.UsersComponent),
    title: 'Angular Demo - Users',
  },

  // Wildcard route - catches any unmatched URLs
  // This should always be last in the routes array
  {
    path: '**',
    redirectTo: '/home',
  },
];
