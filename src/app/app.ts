import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTodo = '';
  todos: { text: string; done: boolean }[] = [];

  add() {
    if (this.newTodo.trim()) {
      this.todos.push({ text: this.newTodo, done: false });
      this.newTodo = '';
    }
  }

  remove(i: number) {
    this.todos.splice(i, 1);
  }

  clearAll() {
    this.todos = [];
  }

  get completed() {
    return this.todos.filter(t => t.done).length;
  }
}