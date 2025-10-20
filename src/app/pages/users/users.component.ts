/**
 * USERS.COMPONENT.TS - Users Demo Component
 *
 * This component demonstrates traditional Angular patterns including:
 * - Service dependency injection
 * - Observable streams and async pipe
 * - HTTP client integration
 * - Loading states and error handling
 * - Component lifecycle management
 *
 * This component works with the UserService to fetch and display user data
 * from the JSONPlaceholder API, showcasing how to handle asynchronous data
 * in Angular applications.
 *
 * Key features demonstrated:
 * - Service injection using inject() function
 * - Observable subscriptions and async pipe
 * - Loading state management
 * - Error handling and user feedback
 * - Component lifecycle (OnInit, OnDestroy)
 * - Data transformation and display
 * - Search functionality
 *
 * Related files:
 * - user.service.ts: Service that provides user data
 * - users.component.html: Template that displays user data
 * - users.component.sass: Styles for the users interface
 * - app.config.ts: Provides HttpClient for the service
 */

import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

import { UserService, User, UserPost, LoadingState } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.sass',
})
export class UsersComponent implements OnInit, OnDestroy {
  // Inject the UserService using the new inject() function
  // This is the modern way to inject dependencies in Angular 14+
  private readonly userService = inject(UserService);

  // Subject for managing component destruction
  // Used to unsubscribe from observables when component is destroyed
  private readonly destroy$ = new Subject<void>();

  // Signal-based state for search functionality
  protected readonly searchQuery = signal('');

  // Observable streams from the service
  // These will be used in the template with the async pipe
  protected users$ = this.userService.getUsers();
  protected loading$ = this.userService.loading$;

  // Local state for component-specific data
  protected selectedUser: User | null = null;
  protected userPosts: UserPost[] = [];
  protected showUserDetails = false;

  // Search functionality
  private readonly searchSubject = new Subject<string>();

  constructor() {
    // Set up search functionality with debouncing
    // This prevents too many API calls while user is typing
    this.searchSubject
      .pipe(
        debounceTime(300), // Wait 300ms after user stops typing
        distinctUntilChanged(), // Only emit if value actually changed
        switchMap((query) => {
          // Switch to new search observable, canceling previous one
          return this.userService.searchUsers(query);
        }),
        takeUntil(this.destroy$) // Unsubscribe when component is destroyed
      )
      .subscribe({
        next: (users) => {
          // Update users observable with search results
          this.users$ = this.userService.searchUsers(this.searchQuery());
        },
        error: (error) => {
          console.error('Search error:', error);
        },
      });
  }

  /**
   * Component lifecycle hook - called after component initialization
   * This is where you typically load initial data
   */
  ngOnInit(): void {
    console.log('Users component initialized');

    // Load initial user data
    this.loadUsers();
  }

  /**
   * Component lifecycle hook - called before component destruction
   * This is where you clean up subscriptions to prevent memory leaks
   */
  ngOnDestroy(): void {
    // Complete the destroy subject to unsubscribe from all observables
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load users from the service
   * Demonstrates service method calls and error handling
   */
  private loadUsers(): void {
    this.users$ = this.userService.getUsers();

    // Logging data off observables
    // The above this.users$ doesn't return any meaningful data (only that it's an observable)
    // So we need to subscribe to it to get the data
    this.users$.subscribe({
      next: (users) => {
        console.log('Users data:', users);
        console.log('Individual users:');
        users.forEach((user, index) => {
          console.log(`User ${index + 1}:`, user);
        });
      },
      error: (error) => {
        console.error('Error loading users:', error);
      },
    });
  }

  /**
   * Handle search input changes
   * Demonstrates reactive search with debouncing
   */
  protected onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const query = target.value;

    // Update signal
    this.searchQuery.set(query);

    // Emit to search subject for debounced processing
    this.searchSubject.next(query);
  }

  /**
   * Clear search and reload all users
   * Demonstrates resetting search state
   */
  protected clearSearch(): void {
    this.searchQuery.set('');
    this.loadUsers();
  }

  /**
   * Select a user and load their details
   * Demonstrates loading related data
   */
  protected selectUser(user: User): void {
    this.selectedUser = user;
    this.showUserDetails = true;
    this.userPosts = [];

    // Load user posts
    this.userService
      .getUserPosts(user.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (posts) => {
          this.userPosts = posts;
        },
        error: (error) => {
          console.error('Error loading user posts:', error);
          this.userPosts = [];
        },
      });
  }

  /**
   * Close user details modal
   * Demonstrates UI state management
   */
  protected closeUserDetails(): void {
    this.showUserDetails = false;
    this.selectedUser = null;
    this.userPosts = [];
  }

  /**
   * Refresh user data
   * Demonstrates reloading data from service
   */
  protected refreshUsers(): void {
    this.userService.clearError();
    this.loadUsers();
  }

  /**
   * Get user initials for avatar display
   * Helper method for template
   */
  protected getUserInitials(user: User): string {
    return user.name
      .split(' ')
      .map((name) => name.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  /**
   * Get user's full address as a formatted string
   * Helper method for template
   */
  protected getUserAddress(user: User): string {
    const { address } = user;
    return `${address.street}, ${address.suite}, ${address.city} ${address.zipcode}`;
  }

  /**
   * Get user's company info as a formatted string
   * Helper method for template
   */
  protected getUserCompany(user: User): string {
    return `${user.company.name} - ${user.company.catchPhrase}`;
  }

  /**
   * Handle loading state changes
   * Demonstrates reactive loading state management
   */
  protected onLoadingStateChange(state: LoadingState): void {
    if (state.error) {
      console.error('Service error:', state.error);
    }
  }

  /**
   * Retry loading users after an error
   * Demonstrates error recovery
   */
  protected retryLoad(): void {
    this.userService.clearError();
    this.loadUsers();
  }
}
