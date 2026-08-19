import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-races',
  imports: [RouterLink],
  templateUrl: './races.html',
  styleUrl: './races.scss'
})
export class Races implements OnInit {

  races = signal<any[]>([]);

  constructor(private f1Service: F1Service) {}

  ngOnInit(): void {
    this.f1Service.getRaces().subscribe({
      next: (data) => {
        this.races.set(data.races ?? []);
      },
      error: (error) => console.error('RACES ERROR:', error)
    });
  }

  raceDisplayName(race: any): string {
    return race.raceName ?? race.circuit?.circuitName ?? 'Unknown Race';
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'TBD';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
