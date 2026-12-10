import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Feature } from '../feature/feature';

@Component({
  imports: [Feature, RouterOutlet, RouterLinkWithHref],
  selector: 'app-course',
  styleUrl: './course.css',
  templateUrl: './course.html',
})
export class Course {
  private route=inject(ActivatedRoute);
  courseId=this.route.snapshot.paramMap.get('id');
 /*getcourseById(){
   let featureObj=new Feature();
  if (this.courseId !== null) {
  let idAsInt: number = parseInt(this.courseId, 10);
  return featureObj.getCourseByid(idAsInt);
}
else{
  return [];

}
   
 }*/
  
}
