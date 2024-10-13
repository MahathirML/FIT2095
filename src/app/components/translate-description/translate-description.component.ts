import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { io } from 'socket.io-client';
import { DatabaseService } from '../../database.service'; // Import your database service
import { SOCKET_IO_URL } from '../../../../models/constants';

@Component({
  selector: 'app-translate-description',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './translate-description.component.html',
  styleUrls: ['./translate-description.component.css']
})
export class TranslateDescriptionComponent implements OnInit {
  socket: any;
  languages = ['bn', 'fr', 'ar']; // Bangla, French, Arabic
  selectedLanguage = 'bn';  // Default to Bangla
  packages: any[] = [];  // Holds the list of packages from the database
  translationResult = '';

  constructor(private databaseService: DatabaseService) {
    this.socket = io(SOCKET_IO_URL);  // Connect to the Socket.io server
  }

  ngOnInit(): void {
    this.loadPackages();  // Fetch the packages from the database when the component initializes

    // Listen for the connect event
    this.socket.on('connect', () => {
      console.log('Successfully connected to the Socket.io server');
    });

    // Listen for the translation result
    this.socket.on('translationResult', (data: any) => {
      console.log('Translation Result:', data.translatedText);
      this.translationResult = data.translatedText;
    });

    // Listen for translation errors
    this.socket.on('translationError', (error: any) => {
      console.error('Translation Error:', error);
    });
  }

  // Fetch packages from the database
  loadPackages(): void {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Populate the packages array with data from the API
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }

  // Emit the translation request to the server
  translateDescription(packageDescription: string) {
    // Emit translation request using Socket.io, send the description and selected language
    this.socket.emit('translateDescription', {
      description: packageDescription || ' ',
      targetLanguage: this.selectedLanguage
    });
  }

  // Helper function to display language names in the dropdown
  getLanguageName(languageCode: string): string {
    const languageMap: { [key: string]: string } = {
      'bn': 'Bangla (Bengali)',
      'fr': 'French',
      'ar': 'Arabic'
    };
  
    // Return the language name
    return languageMap[languageCode];
  }
  
}
