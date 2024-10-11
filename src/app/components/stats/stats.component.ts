import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  // Import CommonModule
import { DatabaseService } from '../../database.service';  // Make sure the path is correct

@Component({
  selector: 'app-stats',
  standalone: true,  // Mark the component as standalone
  imports: [CommonModule],  // Import CommonModule here
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements OnInit {
  stats: any = {};  // Holds the stats data

  constructor(private databaseService: DatabaseService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  // Method to load stats from the service
  loadStats(): void {
    this.databaseService.getStats().subscribe(
      (data: any) => {
        console.log('Stats fetched successfully:', data);  // Log the data to see what is returned
        this.stats = data.stats;  // Assuming the response is in { stats: { ... } } format
      },
      (error) => {
        console.error('Error fetching stats:', error);
      }
    );
  }
}
