import { Routes } from '@angular/router';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { GraphComponent } from './Components/graph/graph.component';
import { SettingsComponent } from './Components/settings/settings.component';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'dashboard', 
    pathMatch: 'full' 
  },
  { 
    path: 'dashboard', 
    component: DashboardComponent 
  },
  { 
    path: 'graph', 
    component: GraphComponent 
  },
  { 
    path: 'settings', 
    component: SettingsComponent 
  }
];