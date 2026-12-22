import { Component, inject,signal,OnInit,computed,effect} from '@angular/core';
import { CommonModule, NgClass, NgStyle } from '@angular/common'
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StatusPipe } from '../../shared/pipes/status-pipe';
import { TruncatePipe } from '../../shared/pipes/truncate-pipe';
import{CourseService,course} from '../../Core/services/course-service';



@Component({
  imports: [CommonModule,NgClass, NgStyle, RouterLink,StatusPipe,TruncatePipe],
  selector: 'app-feature',
  styleUrl: './feature.css',
  templateUrl: './feature.html',
  providers:[CourseService]
})
export class Feature implements OnInit {
  
  constructor() { 
  effect(() => {
   localStorage.setItem('cart',JSON.stringify(this.Cart()));
  });

  }

  ngOnInit(): void {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      this.Cart.set(JSON.parse(storedCart));
    }
    setTimeout(()=>{this.addCourse()},10000)
  
  }
  totalRevenue:number=3.97656677;
    private route=inject(ActivatedRoute);
   private router=inject(Router);
     private courseService=inject(CourseService);
  category=signal(this.route.snapshot.queryParamMap.get('category'));
  displayInfo(){
   let message:string=`Title:\n Description:\n Price:\n Capicity(2/40)`;
   alert(message);
  }


 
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
 

   addCourse(){
    console.log("add course is called");
    this.courseService.addCourse({id:7,title:"New Course",description:"des7",price:500,availableSeats:5,maximumSeats:50,Category:"FS",startDate:new Date(2026,11,15), discount:0.8,isActive:true});
   }
 
   
     getCourseByid(id:number){
   
      return this.courseService.getCourseById(id);
     }
     filterByCategory(value:string){
      this.category.set(value);
      this.router.navigate(['/feature'],{
        queryParams:{category:value}
      })
     
      
      
      

      
     }
     
     filterCategory(){
      return this.courseService.fikterByCategory(this.category());
     
     }
     clearFilter(){
      this.category.set("");
      this.router.navigate(['/feature'])
     }
     Cart=signal<course[]>([]);
     cartLength=computed(()=>this.Cart().length);
     totalPrice=computed(()=>this.Cart().reduce((total,course)=>total+course.price,0));

      
addToCart(CourseObj:course){
  this.Cart.update(value=>[...value,CourseObj]);
 



}
LoadDataFromAPI(){
    this.courseService.egtAllCourseFromAPI().subscribe({
      next:(data:any)=>{console.log(data)},
      error:(err:any)=>{console.log(err)}
     
    });
}

     
}


