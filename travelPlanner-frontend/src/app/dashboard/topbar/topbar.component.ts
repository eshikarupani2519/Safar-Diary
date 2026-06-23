import { Component } from '@angular/core';

@Component({
selector: 'app-topbar',
templateUrl: './topbar.component.html',
styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {

showProfile=false;

toggleProfile(){
this.showProfile=!this.showProfile;
}

logout(){
alert("Logout clicked");
}
menuOpen = false;

toggleMenu(){
this.menuOpen = !this.menuOpen;
}

}