import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { LandingComponent } from './landing/landing/landing.component';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { DashboardHomeComponent } from './dashboard/dashboard-home/dashboard-home.component';
import { TeamsComponent } from './dashboard/teams/teams.component';
// import { RouterModule } from '@angular/router';
import { AiAssistantComponent } from './dashboard/ai-assistant/ai-assistant.component';
import { ProfileComponent } from './dashboard/profile/profile.component';
import { ItineraryComponent } from './dashboard/itinerary/itinerary.component';
import { TripComponent } from './dashboard/trip/trip.component';
import { BudgetComponent } from './dashboard/budget/budget.component';
import { DestinationComponent } from './dashboard/destination/destination.component';

const routes: Routes = [

  { path: '', component: LandingComponent },

  { path: 'login', component: LoginComponent },

  { path: 'register', component: RegisterComponent },
  
  {
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent }
  ]
},
{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path: 'teams', component: TeamsComponent }   // ⭐ ADD THIS
  ]
},
{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path: 'ai', component: AiAssistantComponent }   // ⭐ ADD THIS
  ]
},
{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path:'budget', component:BudgetComponent }   
  ]
},
{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path:'profile', component: ProfileComponent }   // ⭐ ADD THIS
  ]
},{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path:'itinerary', component:ItineraryComponent }   // ⭐ ADD THIS
  ]
},
{
  path: 'dashboard',
  component: DashboardComponent,
  children: [
    { path: '', component: DashboardHomeComponent },

    { path:'trips', component:TripComponent }   ,
     { path:'destinations', component:DestinationComponent } 
  ]
}



];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
