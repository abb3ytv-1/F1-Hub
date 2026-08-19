import { Component, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-driver-detail',
  imports: [RouterLink],
  templateUrl: './driver-detail.html',
  styleUrl: './driver-detail.scss'
})
export class DriverDetail implements OnInit {

  driver = signal<any>(null);
  team = signal<any>(null);
  results = signal<any[]>([]);

  wins = computed(() =>
    this.results().filter(r => r.result?.finishingPosition === 1).length
  );

  podiums = computed(() =>
    this.results().filter(r => r.result?.finishingPosition && r.result.finishingPosition <= 3).length
  );

  seasonPoints = computed(() =>
    this.results().reduce((sum, r) => sum + (r.result?.pointsObtained ?? 0), 0)
  );

  racesEntered = computed(() => this.results().length);

  constructor(
    private route: ActivatedRoute,
    private f1Service: F1Service
  ) {}

  ngOnInit(): void {
    const driverId = this.route.snapshot.paramMap.get('id');

    if (driverId) {
      this.f1Service.getDriver(driverId).subscribe({
        next: (data) => {
          this.driver.set(data.driver);
          this.team.set(data.team);
          this.results.set(data.results ?? []);
        },
        error: (error) => {
          console.error('DRIVER DETAIL ERROR:', error);
        }
      });
    }
  }
}
