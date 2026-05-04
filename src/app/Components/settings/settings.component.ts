import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  private dataService = inject(DataService);
  isSending = false;

  // We use strings here to match your locInput.value in the HTML
  sendReport(location: string, description: string) {
    if (!location || !description) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    this.isSending = true;
    const reportData = { location, description, timestamp: new Date() };

    this.dataService.submitWaterReport(reportData).subscribe({
      next: (response) => {
        this.isSending = false;
        alert('Success: Local report has been synchronized with the SDG 6 database.');
        // Note: Resetting the inputs is easier via template variables 
        // which we will handle in the HTML below.
      },
      error: (err) => {
        this.isSending = false;
        alert('Submission failed. Please check your connection.');
      }
    });
  }
}