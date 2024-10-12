import { Routes } from '@angular/router';

import { DriverListComponent } from './components/driver-list/driver-list.component'; // Create these components
import { DriverAddComponent } from './components/driver-add/driver-add.component';
import { DriverDeleteComponent } from './components/driver-delete/driver-delete.component';
import { DriverUpdateComponent} from './components/driver-update/driver-update.component'; // Fixed import path

import { PackageListComponent } from './components/package-list/package-list.component';
import { PackageAddComponent } from './components/package-add/package-add.component';
import { PackageDeleteComponent } from './components/package-delete/package-delete.component';
import { PackageUpdateComponent } from './components/package-update/package-update.component'; // Add this import
import { StatsComponent } from './components/stats/stats.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { InvalidDataComponent } from './components/invalid-data/invalid-data.component';
import { TranslateDescriptionComponent } from './components/translate-description/translate-description.component';
import { TextToSpeechComponent } from './components/text-to-speech/text-to-speech.component';
import { AiComponent } from './components/ai/ai.component';

export const routes: Routes = [
  { path: 'drivers', component: DriverListComponent }, // GET /
  { path: 'drivers/add', component: DriverAddComponent }, // GET /add
  { path: 'drivers/delete', component: DriverDeleteComponent }, // GET /delete
  { path: 'drivers/update', component: DriverUpdateComponent }, // GET /update (optional based on your structure)

  { path: 'packages', component: PackageListComponent }, // GET /
  { path: 'packages/add', component: PackageAddComponent }, // GET /add
  { path: 'packages/delete', component: PackageDeleteComponent }, // GET /delete
  { path: 'packages/update', component: PackageUpdateComponent }, // New route for updating packages

  {path: 'stats', component: StatsComponent},

  {path: 'translate-description', component: TranslateDescriptionComponent},
  {path: 'text-to-speech', component: TextToSpeechComponent},
  {path: 'ai', component: AiComponent},

  {path: 'invalid-data', component: InvalidDataComponent},
  {path: '', component: PageNotFoundComponent}
];
