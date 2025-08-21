import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrayerTimesComponent } from './components/prayer-times/prayer-times.component';
import { AzkarComponent } from './components/azkar/azkar.component';
import { HabitsComponent } from './components/habits/habits.component';

const routes: Routes = [
  { path: '', redirectTo: '/prayers', pathMatch: 'full' },
  { path: 'prayers', component: PrayerTimesComponent },
  { path: 'azkar', component: AzkarComponent },
  { path: 'habits', component: HabitsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
