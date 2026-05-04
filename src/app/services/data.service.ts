import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
// Ensure these paths match your actual filenames in the /models folder
import { WaterReport, WaterDetail } from '../models/water-quality-model';

@Injectable({ providedIn: 'root' })
export class DataService {

  // 1. Existing GET Request for City Cards
  getWaterReports(): Observable<WaterReport[]> {
    const data: WaterReport[] = [
      { city: 'Manila', country: 'Philippines', wqi: 58, pollutants: [{ name: 'Lead', value: '0.012', unit: 'mg/L' }, { name: 'Arsenic', value: '0.004', unit: 'mg/L' }] },
      { city: 'Baguio', country: 'Philippines', wqi: 72, pollutants: [{ name: 'Lead', value: '0.008', unit: 'mg/L' }, { name: 'Nitrates', value: '4.5', unit: 'mg/L' }] },
      { city: 'California', country: 'USA', wqi: 88, pollutants: [{ name: 'Lead', value: '0.002', unit: 'mg/L' }, { name: 'Nitrates', value: '1.2', unit: 'mg/L' }] },
      { city: 'Johannesburg', country: 'South Africa', wqi: 61, pollutants: [{ name: 'Lead', value: '0.015', unit: 'mg/L' }, { name: 'Arsenic', value: '0.007', unit: 'mg/L' }] },
      { city: 'Berlin', country: 'Germany', wqi: 94, pollutants: [{ name: 'Nitrates', value: '0.8', unit: 'mg/L' }, { name: 'Lead', value: '0.001', unit: 'mg/L' }] },
      { city: 'Sydney', country: 'Australia', wqi: 91, pollutants: [{ name: 'Lead', value: '0.002', unit: 'mg/L' }, { name: 'Arsenic', value: '0.001', unit: 'mg/L' }] }
    ];
    return of(data).pipe(delay(1500));
  }

  // 2. NEW: GET Request for USGS/EEA Table (to fill the empty space)
  getLiveDetails(): Observable<WaterDetail[]> {
    const details: WaterDetail[] = [
      { parameter: 'Streamflow (USGS)', value: 452.1, status: 'Normal', source: 'North America' },
      { parameter: 'Groundwater Level', value: 12.4, status: 'Stable', source: 'EEA Europe' },
      { parameter: 'Dissolved Oxygen', value: 8.2, status: 'Optimal', source: 'Global Sensor Net' },
      { parameter: 'Turbidity Index', value: 1.5, status: 'Clear', source: 'Satellite Monitoring' }
    ];
    return of(details).pipe(delay(2000));
  }

  submitWaterReport(report: any): Observable<any> {
    console.log('API Service: Received payload', report);
    return of({ status: 201, message: 'Created' }).pipe(delay(1000));
  }
}