import { Component, inject } from '@angular/core';
import { CommonModule, NgClass, NgStyle } from '@angular/common'
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StatusPipe } from '../../shared/pipes/status-pipe';
import { TruncatePipe } from '../../shared/pipes/truncate-pipe';


@Component({
  imports: [CommonModule,NgClass, NgStyle, RouterLink,StatusPipe,TruncatePipe],
  selector: 'app-feature',
  styleUrl: './feature.css',
  templateUrl: './feature.html',
})
export class Feature {
  totalRevenue:number=3.97656677;
    private route=inject(ActivatedRoute);
   private router=inject(Router);
  category:string|null=this.route.snapshot.queryParamMap.get('category');
  displayInfo(){
   let message:string=`Title:\n Description:\n Price:\n Capicity(2/40)`;
   alert(message);
  }



   courses:course[]=[{id:1,title:"BackEnd(Asp.Net)",description:"123456789012345678901234567890muha",price:200,availableSeats:5
    ,maximumSeats:20,Category:"BE",startDate:new Date(2026,11,15), discount:0.2,isActive:true},
    {id:2,title:"Full Stack Developer(Asp.net+Angular)",description:"des2",
      price:400,availableSeats:3,maximumSeats:30,Category:"FS",startDate:new Date(2026,10,7), discount:0.3,isActive:true},
    {id:3,title:"Python",description:"des3",price:680,
      availableSeats:2,maximumSeats:40,Category:"PY",startDate:new Date(2026,12,10), discount:0.4,isActive:true},
    {id:4,title:"AI(Engineer)",description:"des4",price:400,availableSeats:17
      ,maximumSeats:35,Category:"AI",startDate:new Date(2026,11,15), discount:0.5,isActive:true},
    {id:5,title:"Networking",description:"des5",price:700,availableSeats:7
      ,maximumSeats:35,Category:"networking",startDate:new Date(2026,11,15), discount:0.6,isActive:true},
    {id:6,title:"Full stack(Rust+Angular)",description:"des6",
      price:500,availableSeats:5,maximumSeats:50,Category:"FS",startDate:new Date(2026,11,15), discount:0.8,isActive:true},



   ];
   changeStylebasedSeats(available:number,maxSeats:number){
    let seatPrecentage=available/maxSeats;
    return{
      "text-success":seatPrecentage>=0.4,
      "text-warning":seatPrecentage>=0.2 && seatPrecentage<0.4,
      "text-danger":seatPrecentage<0.2
    };
   }
   changeTitleStyle(available:number,maxSeats:number){
     let seatPrecentage=available/maxSeats;
         
     if(seatPrecentage>=0.4){
      return{"color":"#008f00"}
     }
     else if(seatPrecentage>=0.2 && seatPrecentage<0.4){ return{"color":"#867d01"}  }
     else{
      return{"color":"#63032b"} 
     }
   



   }
 
   
     getCourseByid(id:number){
      let courseObj=this.courses.filter(obj=>obj.id===id);
      return courseObj;
     }
     filterByCategory(value:string){
      this.category=value;
      this.router.navigate(['/feature'],{
        queryParams:{category:value}
      })
     
      
      
      

      
     }
     
     filterCategory(){
      return this.courses.filter(obj=>!this.category||this.category===obj.Category);
     
     }
     clearFilter(){
      this.category="";
      this.router.navigate(['/feature'])
     }
      


     
}
export interface course{
  id:number;
  title:string;
  description:string;
  price:number;
  availableSeats:number;
  maximumSeats:number;
  Category:string;
  startDate: Date;
  discount:number;
  isActive:boolean;

}

