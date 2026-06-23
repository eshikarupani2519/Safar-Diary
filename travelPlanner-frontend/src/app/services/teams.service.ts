import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// avoid importing 'process' to prevent missing type declarations in TS
declare const process: {
  env: {
    BACKEND_URL?: string;
    [key: string]: string | undefined;
  };
};


@Injectable({
  providedIn: 'root'
})
export class TeamsService {

  private baseUrl = 'http://localhost:8080/api/teams';

  constructor(private http: HttpClient) {}
createTeam(team: any) {
  return this.http.post(this.baseUrl, team,{withCredentials:true});
}

getTeams() {
  console.log(this.baseUrl);
  return this.http.get(this.baseUrl,{withCredentials:true});
}
updateTeam(id:number,team: any) {
  return this.http.put(`${this.baseUrl}/${id}`, team,{withCredentials:true});
}
deleteTeam(id:number) {
  return this.http.patch(`${this.baseUrl}/${id}`,{},{withCredentials:true});
}
addMember(payload: any,team_id:number) {
  return this.http.post(`${this.baseUrl}/${team_id}/members`, payload,{withCredentials:true});
}

getMembers(teamId: number) {
  return this.http.get(`${this.baseUrl}/${teamId}/members`,{withCredentials:true});
}
removeMember(user_id: number,team_id:number) {
  return this.http.delete(`${this.baseUrl}/${team_id}/${user_id}`,{withCredentials:true});
}
}