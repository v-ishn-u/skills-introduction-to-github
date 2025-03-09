import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent {

name : string = "Angular"
date = new Date();
version : number = 18
type : string = "button"

ShowAlert(){

  alert("dotnet")
}

ShowAlert2(message : string){

  alert(message)
}

}


