import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Drivers } from './pages/drivers/drivers';
import { DriverDetail } from './pages/driver-detail/driver-detail';
import { Races } from './pages/races/races';
import { RaceDetail } from './pages/race-detail/race-detail';
import { Standings } from './pages/standings/standings';

export const routes: Routes = [
  { path: '',
    component: Dashboard
  },
  { path: 'drivers',
    component: Drivers
  },
  { path: 'drivers/:id',
    component: DriverDetail
  },
  { path: 'races',
    component: Races
  },
  { path: 'races/:id',
    component: RaceDetail
  },
  { path: 'standings',
    component: Standings
  },
  { path: '**',
    redirectTo: ''
  }
];
