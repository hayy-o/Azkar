import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrayerTimesComponent } from './components/prayer-times/prayer-times.component';
import { HabitsComponent } from './components/habits/habits.component';
import { HeaderComponent } from './components/header/header.component';
import { FastingComponent } from './components/fasting/fasting.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    PrayerTimesComponent,
    HabitsComponent,
    HeaderComponent,
    FastingComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  currentView: string = 'home';

  azkarCategories = [
    { name: 'الأذكار اليومية', view: 'dailyAzkar' },
    { name: 'أذكار الصباح', view: 'morningAzkar' },
    { name: 'أذكار المساء', view: 'eveningAzkar' },
  ];

  dailyAzkar: string[] = [
    'سبحان الله',
    'الحمد لله',
    'الله أكبر',
    'لا إله إلا الله',
    'لا حول ولا قوة إلا بالله',
    'أستغفر الله العظيم وأتوب إليه',
  ];

  morningAzkar: string[] = [
    'اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور',
    'أصبحنا وأصبح الملك لله والحمد لله',
  ];

  eveningAzkar: string[] = [
    'اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير',
    'أمسينا وأمسى الملك لله والحمد لله',
  ];

  openView(view: string) {
    this.currentView = view;
  }

  goHome() {
    this.currentView = 'home';
  }
}
