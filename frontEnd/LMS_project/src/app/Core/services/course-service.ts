import { Service,signal,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


@Service()
export class CourseService {
      private courses=signal<course[]>([{id:1,title:"BackEnd(Asp.Net)",description:"123456789012345678901234567890muha",price:200,availableSeats:5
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
          {id:6,title:"test",description:"des6",
      price:500,availableSeats:5,maximumSeats:50,Category:"FS",startDate:new Date(2026,11,15), discount:0.8,isActive:true}



   ]);
   addCourse(obj:course){
    this.courses.update(value=>[...value,obj]);

   }
   getCourseById(id:number):course{
       let courseObj=this.courses().filter(obj=>obj.id===id);
       return courseObj[0];


   }
   fikterByCategory(category:string|null):course[]{
     return this.courses().filter(obj=>!category||category===obj.Category);
   }
   private httpClient=inject(HttpClient);
   allCourses:any;
private readonly BaseUrl=`${environment.BaseUrl}Courses`;
   egtAllCourseFromAPI(){
    this.allCourses=this.httpClient.get(`${this.BaseUrl}/Paged`,
      {params:{page:1,pageSize:5}});
    return this.allCourses;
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
