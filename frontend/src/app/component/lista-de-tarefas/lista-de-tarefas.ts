import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './task.model'; // Corrigido o caminho
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../Services/task.service'; // Corrigido o caminho

@Component({
  selector: 'app-Lista',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './lista-de-tarefas.html',
  styleUrl: './lista-de-tarefas.css'
})
export class Lista implements OnInit {
  tasks: Task[] = [];
  newTask: string = '';
  editingTaskId: number | null = null;
  editingTaskTitle: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
      },
      error: (error) => {
        console.error('Erro ao carregar tarefas:', error);
      }
    });
  }

  addTask() {
    if (this.newTask.trim()) {
      const task: Task = { title: this.newTask.trim(), done: false };
      
      this.taskService.addTask(task).subscribe({
        next: (newTask) => {
          this.tasks.push(newTask);
          this.newTask = '';
        },
        error: (error) => {
          console.error('Erro ao adicionar tarefa:', error);
        }
      });
    }
  }

  toggleDone(index: number) {
    const task = this.tasks[index];
    const updatedTask = { ...task, done: !task.done };
    
    if (task.id) {
      this.taskService.updateTask(task.id, updatedTask).subscribe({
        next: (updated) => {
          this.tasks[index] = updated;
        },
        error: (error) => {
          console.error('Erro ao atualizar tarefa:', error);
        }
      });
    }
  }

  startEdit(index: number) {
    const task = this.tasks[index];
    if (task.id) {
      this.editingTaskId = task.id;
      this.editingTaskTitle = task.title;
    }
  }

  saveEdit(index: number) {
    const task = this.tasks[index];
    if (task.id && this.editingTaskTitle.trim()) {
      const updatedTask = { ...task, title: this.editingTaskTitle.trim() };
      
      this.taskService.updateTask(task.id, updatedTask).subscribe({
        next: (updated) => {
          this.tasks[index] = updated;
          this.cancelEdit();
        },
        error: (error) => {
          console.error('Erro ao editar tarefa:', error);
        }
      });
    }
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editingTaskTitle = '';
  }

  isEditing(task: Task): boolean {
    return this.editingTaskId === task.id;
  }

  removeTask(index: number) {
    const task = this.tasks[index];
    
    if (task.id) {
      this.taskService.deleteTask(task.id).subscribe({
        next: () => {
          this.tasks.splice(index, 1);
        },
        error: (error) => {
          console.error('Erro ao remover tarefa:', error);
        }
      });
    }
  }
}

