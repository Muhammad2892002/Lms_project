import { Routes } from '@angular/router';
export const CourseRouteChild: Routes=[
    {path:"",pathMatch:'full',redirectTo:'overview'},
      {path:"overview",loadComponent:()=>import('./overview/overview').then(m=>m.Overview)},
        {path:"lessons",loadComponent:()=>import('./lessons/lessons').then(m=>m.Lessons)},
        {path:"review",loadComponent:()=>import('./review/review').then(m=>m.Review)}

];