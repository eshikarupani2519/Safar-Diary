import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TeamsService } from '../../services/teams.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css']
})
export class TeamsComponent implements OnInit {

  teams: any[] = [];
showMemberModal = false;
memberEmail: string | null = null;
selectedTeamForMember: any = null;
  showForm = false;
  editMode = false;

  isEditingMember = false;
  editingMemberIndex: number | null = null;

  selectedTeam: any = null;

  teamForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private teamService: TeamsService,
    private router:Router
  ) {

    this.teamForm = this.fb.group({
      teamName: ['', Validators.required],
     
    });

  }

  ngOnInit(): void {
    this.loadTeams();
  }

  // LOAD TEAMS FROM BACKEND
  loadTeams() {

    this.teamService.getTeams().subscribe({next:(res: any) => {

      this.teams = res.body.map((team: any) => ({
        ...team,
        members: [],
        showMembers: false
      }));
      console.log(this.teams)
    },
    error:(err:any)=>{
      if(err.status==401)this.router.navigate(['login']);
      console.log(err.status)
    }
    });
    
  }
openAddMemberModal(team: any) {
  this.selectedTeamForMember = team;
  this.memberEmail = null;
  this.showMemberModal = true;
}
addMemberToTeam() {

  if (!this.memberEmail) return;

  const payload = {
   
    email:this.memberEmail
  };

  this.teamService.addMember(payload,this.selectedTeamForMember.id).subscribe({next:() => {

    this.getMembers(this.selectedTeamForMember);
    this.closeMemberModal();
  },
  error:(err:any)=>{
    if(err.status==401)this.router.navigate(['login']);
  }
  });

}
closeMemberModal() {
  this.showMemberModal = false;
}
removeMember(team: any, userId: number) {

  this.teamService.removeMember(team.id, userId)
    .subscribe({next:() => {
      this.getMembers(team);
    },
    error:(err:any)=>{
      if(err?.status==401)this.router.navigate(['login']);
    }
});
  


}
  // OPEN CREATE FORM
  openCreateForm() {
console.log("hi")
    this.showForm = true;
    this.editMode = false;
    this.isEditingMember = false;

    this.teamForm.reset();

  }

  // OPEN EDIT TEAM
  openEditForm(team: any) {

    this.showForm = true;
    this.editMode = true;
    this.isEditingMember = false;

    this.selectedTeam = team;
    
    this.teamForm.patchValue({
      teamName: team.teamName,
      tripName: team.trip || ''
    });

  }
  openEditMember(team:any,index:number){

  this.showForm = true;

  this.isEditingMember = true;
  this.editMode = false;

  this.selectedTeamForMember = team;
  this.editingMemberIndex = index;

  this.teamForm.get('tripName')?.clearValidators();
  this.teamForm.get('tripName')?.updateValueAndValidity();

  this.teamForm.patchValue({
    teamName: team.members[index],
    tripName: ''
  });

}

  // SAVE TEAM
  saveTeam() {

    if (this.teamForm.invalid) return;

    const formData = this.teamForm.value;

    // EDIT MEMBER
    if (this.isEditingMember && this.editingMemberIndex !== null) {

      this.selectedTeamForMember.members[this.editingMemberIndex] =
        formData.teamName;

      this.resetForm();
      return;

    }

    // EDIT TEAM
    if (this.editMode) {

      this.selectedTeam.teamName = formData.teamName;
      this.selectedTeam.trip = formData.tripName;
      console.log(this.selectedTeam);
      this.teamService.updateTeam(this.selectedTeam.id,this.selectedTeam).subscribe({
        next:(res:any)=>{
          alert(res.body);
        },
        error:(err:any)=>{
          alert(err.body)
        }
      })
      this.resetForm();
      return;

    }

    // CREATE TEAM API
    const newTeam = {
      teamName: formData.teamName
    };

    this.teamService.createTeam(newTeam).subscribe({next:(res:any) => {

      this.loadTeams();
      this.resetForm();

    },
    error:(err:any)=>{
      alert("cannot create a team")
    }
  });

  }

  // RESET FORM
  resetForm() {

    this.showForm = false;
    this.editMode = false;
    this.isEditingMember = false;

    this.teamForm.reset();

  }

  // GET MEMBERS
  getMembers(team: any) {

    this.teamService.getMembers(team.id).subscribe({next:(members: any) => {
      console.log(members)
      team.members = members.body;

    },
    error:(err:any)=>{
      alert(err.body)
    }
  });

  }

  // TOGGLE MEMBER LIST
  toggleMembers(team: any) {
console.log(team);
    team.showMembers = !team.showMembers;

    if (team.showMembers) {
      this.getMembers(team);
    }

  }

  // DELETE MEMBER
  deleteMember(team: any, id: number) {

    this.teamService.removeMember(id,team.id).subscribe({
      next:(res:any)=>{
        console.log(res.body);
        this.getMembers(team.id)
        alert(res.body);
      },
      error:(err:any)=>{
        console.log(err.body);
        alert(err.body);
      }
    })

  }

  // DELETE TEAM 
  deleteTeam(id: number) {

    this.teamService.deleteTeam(id).subscribe({
      next:(res:any)=>{
        console.log(res.body);
        this.loadTeams();
        alert(res.body);
      },
      error:(err:any)=>{
        console.log(err);
        // if(err.status==401)this.router.navigate(['login'])
        alert(err.body);
      }
    })

  }

}