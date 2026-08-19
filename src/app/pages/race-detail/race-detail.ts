import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-race-detail',
  imports: [RouterLink],
  templateUrl: './race-detail.html',
  styleUrl: './race-detail.scss'
})
export class RaceDetail implements OnInit {

  race = signal<any>(null);

  constructor(
    private route: ActivatedRoute,
    private f1Service: F1Service
  ) {}

  ngOnInit(): void {
    const round = this.route.snapshot.paramMap.get('id');

    if (round) {
      this.f1Service.getRace(round).subscribe({
        next: (data) => {
          console.log('RACE DETAIL RESPONSE:', data);
          this.race.set(data.races?.[0] ?? data.race?.[0] ?? null);
        },
        error: (error) => console.error('RACE DETAIL ERROR:', error)
      });
    }
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'TBD';
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    });
  }
}
