import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Observable } from 'rxjs';
import { WaterReport, WaterDetail } from '../../models/water-quality-model'; 
import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';

@Component({
  selector: 'app-graph',
  standalone: true,
  imports: [CommonModule, AsyncPipe, SafeUrlPipe],
  templateUrl: './graph.component.html'
})
export class GraphComponent {
  private dataService = inject(DataService);

  waterReports$: Observable<WaterReport[]> = this.dataService.getWaterReports();
  liveDetails$: Observable<WaterDetail[]> = this.dataService.getLiveDetails();


  selectedReport: WaterReport | null = null;

  viewDetails(report: WaterReport) {
    this.selectedReport = report;
  }

  closeDetails() {
    this.selectedReport = null;
  }

  getMapUrl(city: string): string {
    const encodedCity = encodeURIComponent(city);
    return `https://maps.google.com/maps?q=${encodedCity}&t=k&z=13&ie=UTF8&iwloc=&output=embed`;
  }

  getHealthRec(wqi: number): string {
    if (wqi > 85) return 'Water is safe for all domestic uses.';
    if (wqi > 65) return 'Safe, but basic filtration is recommended.';
    return 'Action required: Boiling or advanced filtration necessary.';
  }
}