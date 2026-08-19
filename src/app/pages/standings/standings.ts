import { Component, OnInit, signal } from '@angular/core';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-standings',
  imports: [],
  templateUrl: './standings.html',
  styleUrl: './standings.scss'
})
export class Standings implements OnInit {

  activeTab = signal<'drivers' | 'constructors'>('drivers');

  driverStandings = signal<any[]>([]);
  constructorStandings = signal<any[]>([]);

  constructor(private f1Service: F1Service) {}

  ngOnInit(): void {

    this.f1Service.getDriverStandings().subscribe({
      next: (data) => this.driverStandings.set(data.drivers_championship ?? []),
      error: (error) => console.error('DRIVER STANDINGS ERROR:', error)
    });

    this.f1Service.getConstructorStandings().subscribe({
      next: (data) => {
        console.log('CONSTRUCTOR STANDINGS RESPONSE:', data);
        // Key not fully confirmed — check the console log and adjust if needed
        this.constructorStandings.set(data.constructors_championship ?? data.constructor_championship ?? []);
      },
      error: (error) => console.error('CONSTRUCTOR STANDINGS ERROR:', error)
    });
  }

  setTab(tab: 'drivers' | 'constructors'): void {
    this.activeTab.set(tab);
  }
}
