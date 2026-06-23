import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from 'src/app/services/dashboard.service';

@Component({
  selector: 'app-dashboard-home',
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent {
constructor(private dashboardService:DashboardService,private router:Router){}
active_trips!:number;
teams!:number;
trip_progress:any;
recent_trips:any;
remaining_budget:any;
ngOnInit(){
  this.getData();
}
getData(){
  this.dashboardService.getDashboard().subscribe({
    next:(res:any)=>{
      console.log(res.body);
      this.active_trips=res.body.active_trips;
      this.teams=res.body.teams;
this.trip_progress=res.body.trip_progress;
this.recent_trips=res.body.recent_trips;
this.remaining_budget=res.body.remaining_budget;

    }
    ,error:(err:any)=>{
      if(err.status==401)this.router.navigate(['login']);
      console.log(err);
    }
  })
}
}
