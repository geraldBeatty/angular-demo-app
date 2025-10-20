import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Interface for the todo item data structure
export interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.sass',
})
export class TodoItemComponent {
  // INPUT: Data flows FROM parent TO child
  // The @Input decorator allows the parent to pass data to this child component
  @Input({ required: true }) todo!: TodoItem;

  // OUTPUT: Events flow FROM child TO parent
  // The @Output decorator allows this child to emit events back to the parent
  @Output() toggleCompleted = new EventEmitter<number>();
  @Output() deleteTodo = new EventEmitter<number>();
  @Output() updateText = new EventEmitter<{ id: number; text: string }>();
  @Output() updatePriority = new EventEmitter<{
    id: number;
    priority: 'low' | 'medium' | 'high';
  }>();

  // Local state for editing mode
  protected readonly isEditing = signal(false);
  protected readonly editText = signal('');

  // Computed signal for priority styling
  protected readonly priorityClass = computed(() => {
    return `priority-${this.todo.priority}`;
  });

  // Computed signal for completion styling
  protected readonly completionClass = computed(() => {
    return this.todo.completed ? 'completed' : 'pending';
  });

  // Method to start editing
  protected startEdit(): void {
    this.isEditing.set(true);
    this.editText.set(this.todo.text);
  }

  // Method to cancel editing
  protected cancelEdit(): void {
    this.isEditing.set(false);
    this.editText.set('');
  }

  // Method to save edited text
  protected saveEdit(): void {
    if (this.editText().trim()) {
      // Emit event back to parent with updated data
      this.updateText.emit({
        id: this.todo.id,
        text: this.editText().trim(),
      });
      this.isEditing.set(false);
    }
  }

  // Method to handle completion toggle
  protected onToggleCompleted(): void {
    // Emit event back to parent
    this.toggleCompleted.emit(this.todo.id);
  }

  // Method to handle deletion
  protected onDelete(): void {
    // Emit event back to parent
    this.deleteTodo.emit(this.todo.id);
  }

  // Method to handle priority change
  protected onPriorityChange(priority: 'low' | 'medium' | 'high'): void {
    // Emit event back to parent
    this.updatePriority.emit({
      id: this.todo.id,
      priority,
    });
  }

  // Method to handle key press in edit mode
  protected onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.saveEdit();
    } else if (event.key === 'Escape') {
      this.cancelEdit();
    }
  }
}
