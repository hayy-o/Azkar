import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fasting',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fasting.component.html',
  styleUrls: ['./fasting.component.css']
})
export class FastingComponent {
  fastingHabits = [
    { name: 'صيام يوم الإثنين', done: false },
    { name: 'صيام يوم الخميس', done: false },
    { name: 'صيام 13 من الشهر الهجري', done: false },
    { name: 'صيام 14 من الشهر الهجري', done: false },
    { name: 'صيام 15 من الشهر الهجري', done: false },
  ];
}
