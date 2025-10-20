/**
 * COUNTER.COMPONENT.TS - Counter Demo Component
 *
 * This component demonstrates Angular's new Signals feature, which is a
 * modern reactive primitive for state management. Signals provide fine-grained
 * reactivity and better performance compared to traditional change detection.
 *
 * Key features demonstrated:
 * - Signal creation and usage
 * - Computed signals (derived state)
 * - Effect signals (side effects)
 * - Signal updates and mutations
 * - Reactive state management
 * - Modern Angular patterns vs traditional approaches
 *
 * Related files:
 * - counter.component.html: Template that displays the counter UI
 * - counter.component.sass: Styles for the counter interface
 * - app.routes.ts: Route configuration that loads this component
 */

import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.sass',
})
export class CounterComponent {
  // Basic signal - reactive primitive that holds a value
  // Signals automatically track dependencies and update the UI when they change
  protected readonly count = signal(0);

  // Step signal - controls how much the counter increments/decrements
  protected readonly step = signal(1);

  // Computed signal - derived state that automatically updates when dependencies change
  // This is similar to computed properties in Vue or derived state in React
  protected readonly doubleCount = computed(() => this.count() * 2);

  // Another computed signal - shows the square of the count
  protected readonly squaredCount = computed(() => this.count() * this.count());

  // Computed signal that combines multiple signals
  protected readonly countInfo = computed(() => ({
    current: this.count(),
    step: this.step(),
    double: this.doubleCount(),
    squared: this.squaredCount(),
    isEven: this.count() % 2 === 0,
    isPositive: this.count() > 0,
  }));

  constructor() {
    // Effect signal - runs side effects when dependencies change
    // This is similar to useEffect in React or watch in Vue
    effect(() => {
      const currentCount = this.count();
      console.log(`Counter changed to: ${currentCount}`);

      // Example side effect: update document title
      document.title = `Counter: ${currentCount}`;
    });

    // Another effect to demonstrate multiple effects
    effect(() => {
      const info = this.countInfo();
      if (info.isEven) {
        console.log('Count is even!');
      }
    });
  }

  // Methods to update signals
  // These demonstrate the different ways to update signal values

  /**
   * Increment the counter by the current step value
   * Uses update() method to modify signal based on current value
   */
  protected increment(): void {
    this.count.update((current) => current + this.step());
  }

  /**
   * Decrement the counter by the current step value
   * Uses update() method to modify signal based on current value
   */
  protected decrement(): void {
    this.count.update((current) => current - this.step());
  }

  /**
   * Reset the counter to zero
   * Uses set() method to directly set a new value
   */
  protected reset(): void {
    this.count.set(0);
  }

  /**
   * Set a specific count value
   * Uses set() method to directly set a new value
   */
  protected setCount(value: number): void {
    this.count.set(value);
  }

  /**
   * Update the step value
   * Demonstrates updating a different signal
   */
  protected updateStep(newStep: number): void {
    this.step.set(newStep);
  }

  /**
   * Multiply the current count by 2
   * Demonstrates more complex signal updates
   */
  protected double(): void {
    this.count.update((current) => current * 2);
  }

  /**
   * Square the current count
   * Demonstrates more complex signal updates
   */
  protected square(): void {
    this.count.update((current) => current * current);
  }

  // Comparison with traditional Angular approach
  // In traditional Angular (pre-signals), you would use:
  // - Properties with change detection
  // - OnPush change detection strategy
  // - Manual change detection triggers
  // - More complex state management patterns

  // With signals, you get:
  // - Automatic dependency tracking
  // - Fine-grained reactivity
  // - Better performance
  // - Simpler state management
  // - No need for OnPush or manual change detection
}
