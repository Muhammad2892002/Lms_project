
import { Start } from '../start/start';
import { Component, OnInit,signal } from '@angular/core';

@Component({
  imports: [Start, Start],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  count=signal(0);
  changeCount(){
    console.log("count is : ",this.count);
    this.count.set(5);
  }
  ngOnInit(): void {
    setTimeout(()=>{
   
      this.count.set(5);
         console.log("count is : ",this.count);
    },10000);
    
  }
  reset(){
    this.count.set(0);
  }
  Increment(){
    console.log("count is : ",this.count());
    this.count.update((value)=>value+1);
  }
}
