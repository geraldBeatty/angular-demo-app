/**
 * USER.SERVICE.TS - User Service
 *
 * This service demonstrates traditional Angular patterns including:
 * - HTTP client usage for API calls
 * - Observable-based reactive programming with RxJS
 * - Service dependency injection
 * - Error handling and loading states
 * - Data transformation and mapping
 *
 * This service uses the JSONPlaceholder API (https://jsonplaceholder.typicode.com/)
 * to fetch user data, demonstrating real-world HTTP operations.
 *
 * Key features demonstrated:
 * - HttpClient for making API calls
 * - Observable streams and operators
 * - Error handling with catchError
 * - Loading state management
 * - Data transformation with map operator
 * - Service injection and dependency management
 *
 * Related files:
 * - users.component.ts: Component that injects and uses this service
 * - app.config.ts: Provides HttpClient to the application
 * - app.routes.ts: Route that loads the users component
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap, finalize } from 'rxjs/operators';

// Interface for user data from the API
// This demonstrates TypeScript interfaces for API responses
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Interface for user posts (additional API call)
export interface UserPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Interface for loading state
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root', // This makes the service available throughout the app
})
export class UserService {
  // Inject HttpClient using the new inject() function
  // This is the modern way to inject dependencies in Angular 14+
  private readonly http = inject(HttpClient);

  // Base URL for the JSONPlaceholder API
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  // BehaviorSubject for managing loading state
  // This allows components to subscribe to loading state changes
  private readonly loadingSubject = new BehaviorSubject<LoadingState>({
    isLoading: false,
    error: null,
  });

  // Public observable for loading state
  public readonly loading$ = this.loadingSubject.asObservable();

  /**
   * Get all users from the API
   * Demonstrates basic HTTP GET request with error handling
   */
  getUsers(): Observable<User[]> {
    this.setLoading(true);

    return this.http.get<User[]>(`${this.baseUrl}/users`).pipe(
      // Transform the data if needed
      map((users) => {
        // Add a computed property to each user
        return users.map((user) => ({
          ...user,
          // Create a display name combining name and username
          displayName: `${user.name} (@${user.username})`,
        }));
      }),
      // Handle errors
      catchError((error) => {
        console.error('Error fetching users:', error);
        this.setError('Failed to load users. Please try again.');
        return throwError(() => error);
      }),
      // Finalize - runs regardless of success or error
      finalize(() => this.setLoading(false))
    );
  }

  /**
   * Get a specific user by ID
   * Demonstrates parameterized HTTP GET request
   */
  getUserById(id: number): Observable<User> {
    this.setLoading(true);

    return this.http.get<User>(`${this.baseUrl}/users/${id}`).pipe(
      // Transform the user data
      map((user) => ({
        ...user,
        displayName: `${user.name} (@${user.username})`,
      })),
      catchError((error) => {
        console.error(`Error fetching user ${id}:`, error);
        this.setError(`Failed to load user ${id}. Please try again.`);
        return throwError(() => error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  /**
   * Get posts for a specific user
   * Demonstrates related data fetching
   */
  getUserPosts(userId: number): Observable<UserPost[]> {
    this.setLoading(true);

    return this.http.get<UserPost[]>(`${this.baseUrl}/posts?userId=${userId}`).pipe(
      // Limit to first 5 posts for demo purposes
      map((posts) => posts.slice(0, 5)),
      catchError((error) => {
        console.error(`Error fetching posts for user ${userId}:`, error);
        this.setError(`Failed to load posts for user ${userId}. Please try again.`);
        return throwError(() => error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  /**
   * Search users by name or email
   * Demonstrates client-side filtering (in a real app, this would be server-side)
   */
  searchUsers(query: string): Observable<User[]> {
    if (!query.trim()) {
      return this.getUsers();
    }

    this.setLoading(true);

    return this.getUsers().pipe(
      map((users) => {
        const searchTerm = query.toLowerCase();
        return users.filter(
          (user) =>
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.username.toLowerCase().includes(searchTerm)
        );
      }),
      catchError((error) => {
        console.error('Error searching users:', error);
        this.setError('Failed to search users. Please try again.');
        return throwError(() => error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  /**
   * Get users with their posts (combined data)
   * Demonstrates combining multiple API calls
   */
  getUsersWithPosts(): Observable<(User & { posts: UserPost[] })[]> {
    this.setLoading(true);

    return this.getUsers().pipe(
      // For each user, fetch their posts
      map((users) => {
        // In a real app, you might use forkJoin or switchMap here
        // For demo purposes, we'll return users without posts
        return users.map((user) => ({
          ...user,
          posts: [] as UserPost[],
        }));
      }),
      catchError((error) => {
        console.error('Error fetching users with posts:', error);
        this.setError('Failed to load users with posts. Please try again.');
        return throwError(() => error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  /**
   * Set loading state
   * Private method for managing loading state
   */
  private setLoading(isLoading: boolean): void {
    this.loadingSubject.next({
      isLoading,
      error: null,
    });
  }

  /**
   * Set error state
   * Private method for managing error state
   */
  private setError(error: string): void {
    this.loadingSubject.next({
      isLoading: false,
      error,
    });
  }

  /**
   * Clear error state
   * Public method for clearing errors
   */
  clearError(): void {
    this.loadingSubject.next({
      isLoading: this.loadingSubject.value.isLoading,
      error: null,
    });
  }

  /**
   * Get current loading state
   * Utility method for getting current state
   */
  getCurrentLoadingState(): LoadingState {
    return this.loadingSubject.value;
  }
}
