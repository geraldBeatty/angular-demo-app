/**
 * TODO-LIST.COMPONENT.TS - Todo List Demo Component
 *
 * This component demonstrates Angular's new control flow syntax (@if, @for, @empty)
 * and modern form handling patterns. It showcases how the new control flow
 * provides better performance and cleaner syntax compared to traditional *ngIf and *ngFor.
 *
 * Key features demonstrated:
 * - New control flow syntax (@if, @for, @empty)
 * - Two-way data binding with ngModel
 * - Template reference variables
 * - Array manipulation and filtering
 * - Form handling and validation
 * - Local component state management
 * - Event handling and user interactions
 *
 * Related files:
 * - todo-list.component.html: Template using new control flow syntax
 * - todo-list.component.sass: Styles for the todo interface
 * - app.routes.ts: Route configuration that loads this component
 */

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoItemComponent, TodoItem } from './todo-item/todo-item.component';

// Interface for todo items
// This demonstrates TypeScript interfaces in Angular components
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule, TodoItemComponent], // Import FormsModule for ngModel and TodoItemComponent
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.sass',
})
export class TodoListComponent {
  // Signal-based state management
  // Using signals for reactive state that automatically updates the UI
  protected readonly todos = signal<Todo[]>([]);
  protected readonly newTodoText = signal('');
  protected readonly filter = signal<'all' | 'active' | 'completed'>('all');
  protected readonly sortBy = signal<'created' | 'priority' | 'alphabetical'>('created');

  // Computed signals for derived state
  protected readonly filteredTodos = signal<Todo[]>([]);
  protected readonly completedCount = signal(0);
  protected readonly activeCount = signal(0);
  protected readonly totalCount = signal(0);

  // Counter for generating unique IDs
  private nextId = 1;

  constructor() {
    // Initialize with some sample todos
    this.initializeSampleTodos();

    // Update computed signals when todos change
    this.updateComputedSignals();
  }

  /**
   * Initialize with sample todos for demonstration
   */
  private initializeSampleTodos(): void {
    const sampleTodos: Todo[] = [
      {
        id: this.nextId++,
        text: 'Learn Angular Signals',
        completed: false,
        createdAt: new Date(),
        priority: 'high',
      },
      {
        id: this.nextId++,
        text: 'Explore new control flow syntax',
        completed: true,
        createdAt: new Date(Date.now() - 86400000), // Yesterday
        priority: 'medium',
      },
      {
        id: this.nextId++,
        text: 'Build a demo application',
        completed: false,
        createdAt: new Date(Date.now() - 172800000), // Two days ago
        priority: 'high',
      },
    ];

    this.todos.set(sampleTodos);
  }

  /**
   * Update computed signals based on current todos
   */
  private updateComputedSignals(): void {
    const currentTodos = this.todos();

    // Update counts
    this.completedCount.set(currentTodos.filter((todo) => todo.completed).length);
    this.activeCount.set(currentTodos.filter((todo) => !todo.completed).length);
    this.totalCount.set(currentTodos.length);

    // Update filtered todos
    let filtered = currentTodos;

    // Apply filter
    switch (this.filter()) {
      case 'active':
        filtered = filtered.filter((todo) => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter((todo) => todo.completed);
        break;
      // 'all' case - no filtering needed
    }

    // Apply sorting
    switch (this.sortBy()) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        filtered = filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      case 'alphabetical':
        filtered = filtered.sort((a, b) => a.text.localeCompare(b.text));
        break;
      case 'created':
      default:
        filtered = filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
    }

    this.filteredTodos.set(filtered);
  }

  /**
   * Add a new todo item
   * Demonstrates signal updates and form handling
   */
  protected addTodo(): void {
    const text = this.newTodoText().trim();
    if (!text) return;

    const newTodo: Todo = {
      id: this.nextId++,
      text,
      completed: false,
      createdAt: new Date(),
      priority: 'medium',
    };

    // Update todos signal with new item
    this.todos.update((todos) => [...todos, newTodo]);
    this.newTodoText.set('');
    this.updateComputedSignals();
  }

  /**
   * Toggle todo completion status
   * Demonstrates updating specific items in an array
   */
  protected toggleTodo(id: number): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
    this.updateComputedSignals();
  }

  /**
   * Delete a todo item
   * Demonstrates removing items from an array
   */
  protected deleteTodo(id: number): void {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
    this.updateComputedSignals();
  }

  /**
   * Update todo text
   * Demonstrates editing items in an array
   */
  protected updateTodoText(id: number, newText: string): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText.trim() } : todo))
    );
    this.updateComputedSignals();
  }

  /**
   * Update todo priority
   * Demonstrates updating specific properties
   */
  protected updateTodoPriority(id: number, priority: 'low' | 'medium' | 'high'): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, priority } : todo))
    );
    this.updateComputedSignals();
  }

  /**
   * Set filter type
   * Demonstrates signal updates and computed state
   */
  protected setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filter.set(filter);
    this.updateComputedSignals();
  }

  /**
   * Set sort type
   * Demonstrates signal updates and computed state
   */
  protected setSortBy(sortBy: 'created' | 'priority' | 'alphabetical'): void {
    this.sortBy.set(sortBy);
    this.updateComputedSignals();
  }

  /**
   * Clear all completed todos
   * Demonstrates bulk operations on arrays
   */
  protected clearCompleted(): void {
    this.todos.update((todos) => todos.filter((todo) => !todo.completed));
    this.updateComputedSignals();
  }

  /**
   * Mark all todos as completed
   * Demonstrates bulk operations on arrays
   */
  protected markAllCompleted(): void {
    this.todos.update((todos) => todos.map((todo) => ({ ...todo, completed: true })));
    this.updateComputedSignals();
  }

  /**
   * Get priority color class for styling
   * Helper method for template
   */
  protected getPriorityClass(priority: 'low' | 'medium' | 'high'): string {
    return `priority-${priority}`;
  }

  /**
   * Handle form submission
   * Demonstrates form event handling
   */
  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.addTodo();
  }

  /**
   * Handle Enter key press in input
   * Demonstrates keyboard event handling
   */
  protected onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.addTodo();
    }
  }

  // ========================================
  // CHILD COMPONENT EVENT HANDLERS
  // ========================================
  // These methods demonstrate unidirectional data flow:
  // Child components emit events, parent handles them and updates state

  /**
   * Handle todo completion toggle from child component
   * Demonstrates parent-child communication via events
   */
  protected onTodoToggleCompleted(id: number): void {
    this.toggleTodo(id);
  }

  /**
   * Handle todo deletion from child component
   * Demonstrates parent-child communication via events
   */
  protected onTodoDelete(id: number): void {
    this.deleteTodo(id);
  }

  /**
   * Handle todo text update from child component
   * Demonstrates parent-child communication via events
   */
  protected onTodoUpdateText(event: { id: number; text: string }): void {
    this.updateTodoText(event.id, event.text);
  }

  /**
   * Handle todo priority update from child component
   * Demonstrates parent-child communication via events
   */
  protected onTodoUpdatePriority(event: { id: number; priority: 'low' | 'medium' | 'high' }): void {
    this.updateTodoPriority(event.id, event.priority);
  }

  /**
   * Convert Todo to TodoItem for child component
   * Demonstrates data transformation between parent and child
   */
  protected convertToTodoItem(todo: Todo): TodoItem {
    return {
      id: todo.id,
      text: todo.text,
      completed: todo.completed,
      priority: todo.priority,
      createdAt: todo.createdAt,
    };
  }
}
