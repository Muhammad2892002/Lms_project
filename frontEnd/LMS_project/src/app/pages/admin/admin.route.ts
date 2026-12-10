import { Routes } from '@angular/router';
export const Adminroutes: Routes=[
    {path:"",pathMatch:'full',redirectTo:'course'},
    {path:'course',loadComponent:()=>import('./course/course').then(m=>m.Course)},
    {path:'std',loadComponent:()=>import('./student/student').then(m=>m.Student)},
    {path:'reports',loadComponent:()=>import('./report/report').then(m=>m.Report)}
];