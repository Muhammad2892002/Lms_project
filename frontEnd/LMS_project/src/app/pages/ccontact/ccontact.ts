import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EnglishOnly } from '../../shared/english-only';
import { Checknumber } from '../../shared/checknumber';

@Component({
  imports: [FormsModule,EnglishOnly,Checknumber],
  selector: 'app-ccontact',
  styleUrl: './ccontact.css',
  templateUrl: './ccontact.html',
})
export class Ccontact {
    /*<p>Name:</p>
  <p>Email:</p>
  <p>Subject:</p>
  <p>Message:</p>*/
  name:string="Jhon";
  email:String="JhonDoe@123.com";
  phone:string="0791407477";
  subject:string="greeting";
  message:string="nothing too"
  changeName(event:any){
    this.name=event.target.value;
  }
  changeEmail(event:any){
      this.email=event.target.value;

  }
    changePhone(event:any){
      this.phone=event.target.value;

  }
    changeSubject(event:any){
      this.subject=event.target.value;

  }
    changeMessage(event:any){
      this.message=event.target.value;

  }
}

