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
import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
    { path: 'signup', component: SignupComponent },
    { path: 'login', component: LoginComponent },

    { path: '', component: DashboardComponent, canActivate: [AuthGuard] },  // Redirect root to login

    { path: 'drivers', component: DriverListComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'drivers/add', component: DriverAddComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'drivers/delete', component: DriverDeleteComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'drivers/update', component: DriverUpdateComponent, canActivate: [AuthGuard] }, // Protected (optional based on your structure)
  
    // Packages routes
    { path: 'packages', component: PackageListComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'packages/add', component: PackageAddComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'packages/delete', component: PackageDeleteComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'packages/update', component: PackageUpdateComponent, canActivate: [AuthGuard] }, // Protected
  
    // Other components routes
    { path: 'stats', component: StatsComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'translate-description', component: TranslateDescriptionComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'text-to-speech', component: TextToSpeechComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'ai', component: AiComponent, canActivate: [AuthGuard] }, // Protected
    { path: 'invalid-data', component: InvalidDataComponent, canActivate: [AuthGuard] }, // Protected
  
    // Handle unknown paths
    { path: '**', component: PageNotFoundComponent },  // Page not found
];
