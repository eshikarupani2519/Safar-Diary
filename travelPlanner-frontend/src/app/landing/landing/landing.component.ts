import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {

  showPopup:boolean = false;

  submitReview(){
    this.showPopup = true;
  }

  closePopup(){
    this.showPopup = false;
  }
rating:number = 0;

setRating(value:number){
this.rating = value;
}


}