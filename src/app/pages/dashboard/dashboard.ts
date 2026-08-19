import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  driverStandings = signal<any[]>([]);
  lastRace = signal<any>(null);
  nextRace = signal<any>(null);

  topDrivers = computed(() => this.driverStandings().slice(0, 5));
  championshipLeader = computed(() => this.driverStandings()[0] ?? null);

  constructor(private f1Service: F1Service) {}

  ngOnInit(): void {

    this.f1Service.getDriverStandings().subscribe({
      next: (data) => this.driverStandings.set(data.drivers_championship ?? []),
      error: (error) => console.error('DASHBOARD DRIVER STANDINGS ERROR:', error)
    });

    this.f1Service.getLatestRace().subscribe({
      next: (data) => this.lastRace.set(data.race?.[0] ?? null),
      error: (error) => console.error('DASHBOARD LAST RACE ERROR:', error)
    });

    this.f1Service.getNextRace().subscribe({
      next: (data) => this.nextRace.set(data.race?.[0] ?? null),
      error: (error) => console.error('DASHBOARD NEXT RACE ERROR:', error)
    });
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'TBD';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  raceDisplayName(race: any): string {
    if (!race) return 'TBD';
    return race.raceName ?? race.circuit?.circuitName ?? 'Unknown Race';
  }
}
