import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GraphComponent } from './graph.component';
import { provideHttpClient } from '@angular/common/http';
import { DataService } from '../../services/data.service';
import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';
import { of } from 'rxjs';

describe('GraphComponent', () => {
  let component: GraphComponent;
  let fixture: ComponentFixture<GraphComponent>;
  let mockDataService: any;

  beforeEach(async () => {
    // 1. Create a mock for the DataService so we don't make real API calls in tests
    mockDataService = {
      getWaterReports: () => of([]),
      getLiveDetails: () => of([])
    };

    await TestBed.configureTestingModule({
      imports: [GraphComponent, SafeUrlPipe], 
      providers: [
        provideHttpClient(),
        { provide: DataService, useValue: mockDataService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should clear selectedReport when closeDetails is called', () => {
    component.selectedReport = { city: 'Test', country: 'Test', wqi: 100, pollutants: [] };
    component.closeDetails();
    expect(component.selectedReport).toBeNull();
  });
});