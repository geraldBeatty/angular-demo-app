/**
 * APP.CONFIG.TS - Application Configuration
 *
 * This file configures the Angular application using the new standalone approach.
 * It replaces the traditional NgModule and defines all the providers and services
 * that the application needs.
 *
 * Key providers configured:
 * 1. provideBrowserGlobalErrorListeners() - Global error handling
 * 2. provideZonelessChangeDetection() - Modern change detection (no Zone.js)
 * 3. provideRouter() - Routing functionality
 * 4. provideHttpClient() - HTTP client for API calls
 *
 * Related files:
 * - app.routes.ts: Route definitions used by provideRouter()
 * - main.ts: Uses this configuration to bootstrap the app
 * - All components: Can inject services provided here
 */

import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { routes } from './app.routes';

// Application configuration object that defines all providers
// This replaces the traditional NgModule providers array
export const appConfig: ApplicationConfig = {
  providers: [
    // Global error handling - catches unhandled errors across the app
    provideBrowserGlobalErrorListeners(),

    // Zoneless change detection - Angular's new change detection system
    // This is more performant than the traditional Zone.js approach
    provideZonelessChangeDetection(),

    // Router configuration - enables navigation between components
    // Uses the routes defined in app.routes.ts
    provideRouter(routes),

    // HTTP client - enables making API calls
    // withInterceptorsFromDi() allows using traditional interceptors
    provideHttpClient(withInterceptorsFromDi()),
  ],
};
