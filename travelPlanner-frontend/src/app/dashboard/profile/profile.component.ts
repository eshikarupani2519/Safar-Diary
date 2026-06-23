import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
selector: 'app-profile',
templateUrl: './profile.component.html',
styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

profileForm: FormGroup;

editMode=false;

constructor(
private fb:FormBuilder,
private authService:AuthService
){

this.profileForm = this.fb.group({

name:['Esha',Validators.required],
email:['esha@gmail.com',[Validators.required,Validators.email]],
phone:['9876543210',Validators.required]

});

}

toggleEdit(){

this.editMode = !this.editMode;

if(!this.editMode){
this.profileForm.disable();
}else{
this.profileForm.enable();
}

}

saveProfile(){

if(this.profileForm.invalid) return;

console.log("Updated Profile", this.profileForm.value);

this.editMode=false;
this.profileForm.disable();

}

ngOnInit(){

this.profileForm.disable();

this.authService.getCurrentUser().subscribe((data:any)=>{

this.profileForm.patchValue({
name:data.name,
email:data.email,
phone:data.phone
});

});

}

}