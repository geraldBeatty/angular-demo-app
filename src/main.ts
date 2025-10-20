/**
 * MAIN.TS - Application Bootstrap File
 *
 * This is the entry point of our Angular application. It's responsible for:
 * 1. Bootstrapping the root App component
 * 2. Providing the application configuration
 * 3. Handling any bootstrap errors
 *
 * In Angular 20+, we use bootstrapApplication() instead of the older
 * platformBrowserDynamic().bootstrapModule() approach. This is part of
 * the standalone component architecture.
 *
 * Related files:
 * - app/app.config.ts: Contains the application configuration
 * - app/app.ts: The root component that gets bootstrapped
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Bootstrap the application with the root component and configuration
// This replaces the older NgModule-based bootstrap approach
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
