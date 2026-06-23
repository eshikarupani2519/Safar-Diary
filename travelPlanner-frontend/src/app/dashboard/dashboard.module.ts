import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';
import { TeamsComponent } from './teams/teams.component';
import { AiAssistantComponent } from './ai-assistant/ai-assistant.component';
import { ProfileComponent } from './profile/profile.component';
import { ItineraryComponent } from './itinerary/itinerary.component';
import { TripComponent } from './trip/trip.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { BudgetComponent } from './budget/budget.component';
import { DestinationComponent } from './destination/destination.component';
import { DashboardComponent } from './dashboard/dashboard.component';

@NgModule({
  declarations: [
   
    SidebarComponent,
    TopbarComponent,
    DashboardHomeComponent,
    TeamsComponent,
    AiAssistantComponent,
    ProfileComponent,
    ItineraryComponent,
    TripComponent,
    BudgetComponent,
    DestinationComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
FormsModule,
BrowserModule
  ]
})
export class DashboardModule { }