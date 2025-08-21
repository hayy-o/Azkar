import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prayer-times',
  standalone: true,       // مهم جدًا للـ Standalone Component
  imports: [CommonModule, FormsModule], // هنا بنضيف اللي نحتاجه
  templateUrl: './prayer-times.component.html',
  styleUrls: ['./prayer-times.component.css']
})
export class PrayerTimesComponent {
  prayers = [
    { name: 'الفجر', time: '05:00', done: false },
    { name: 'الظهر', time: '12:30', done: false },
    { name: 'العصر', time: '15:45', done: false },
    { name: 'المغرب', time: '18:15', done: false },
    { name: 'العشاء', time: '19:45', done: false },
  ];

  gregorianDate: string;
  hijriDate: string;

  constructor() {
    const today = new Date();
    this.gregorianDate = today.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    try {
      this.hijriDate = new Intl.DateTimeFormat('ar-TN-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(today);
    } catch {
      this.hijriDate = 'التاريخ الهجري غير متوفر';
    }
  }
}
