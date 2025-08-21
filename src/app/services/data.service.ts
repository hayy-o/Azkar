import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  getPrayerTimes() {
    return [
      {name:'Fajr', time:'05:00 AM'},
      {name:'Dhuhr', time:'12:15 PM'},
      {name:'Asr', time:'03:45 PM'},
      {name:'Maghrib', time:'06:30 PM'},
      {name:'Isha', time:'08:00 PM'},
    ];
  }

  getAzkar() {
    return [
      'SubhanAllah',
      'Alhamdulillah',
      'Allahu Akbar',
      'La ilaha illallah',
      'Astaghfirullah'
    ];
  }
}
