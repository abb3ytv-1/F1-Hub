import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class F1Service {

  private apiUrl = 'https://f1api.dev/api';

  constructor(private http: HttpClient) {}

  getCurrentDrivers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/drivers`);
  }

  getCurrentRaces(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current`);
  }

  getLatestRace(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/last`);
  }

  getNextRace(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/next`);
  }

  getDriverStandings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/drivers-championship`);
  }

  getDriver(driverId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/drivers/${driverId}`);
  }

getRaces(): Observable<any> {
  return this.http.get(`${this.apiUrl}/current`);
}

  getRace(round: string | number): Observable<any> {
    return this.http.get(`${this.apiUrl}/2026/${round}`);
  }

  getConstructorStandings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/current/constructors-championship`);
  }


}
