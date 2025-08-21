import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Habit = { id: number; name: string; done: boolean };

@Component({
  selector: 'app-habits',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './habits.component.html',
  styleUrls: ['./habits.component.css']
})
export class HabitsComponent {
  habits: Habit[] = [];
  newHabit = '';

  ngOnInit() {
    const saved = localStorage.getItem('habits');
    this.habits = saved ? JSON.parse(saved) : [
      { id: 1, name: 'صلاة الفجر', done: false },
      { id: 2, name: 'أذكار الصباح', done: false },
      { id: 3, name: 'قراءة 2 صفحات قرآن', done: false },
    ];
  }

  private persist() {
    localStorage.setItem('habits', JSON.stringify(this.habits));
  }

  addHabit() {
    const name = this.newHabit.trim();
    if (!name) return;
    const id = this.habits.length ? Math.max(...this.habits.map(h => h.id)) + 1 : 1;
    this.habits = [...this.habits, { id, name, done: false }];
    this.newHabit = '';
    this.persist();
  }

  toggle(h: Habit) {
    h.done = !h.done;
    this.persist();
  }

  toggleByCheckbox(_event: any, h: Habit) {
    // ngModel بيعدل القيمة، إحنا بس بنحفظ
    this.persist();
  }

  deleteHabit(id: number) {
    this.habits = this.habits.filter(h => h.id !== id);
    this.persist();
  }

  clearCompleted() {
    this.habits = this.habits.filter(h => !h.done);
    this.persist();
  }

  markAll(val: boolean) {
    this.habits = this.habits.map(h => ({ ...h, done: val }));
    this.persist();
  }

  get completedCount() {
    return this.habits.filter(h => h.done).length;
  }

  get progressPercent() {
    const total = this.habits.length || 1;
    return Math.round((this.completedCount / total) * 100);
  }
}
