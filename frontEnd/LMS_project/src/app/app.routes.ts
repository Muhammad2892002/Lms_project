import { Routes } from '@angular/router';
import { Home } from './pages/home/home';


export const routes: Routes = [
    {path:"",component:Home}
    ,{path:"feature",loadComponent:()=>import('./pages/feature/feature').then(m=>m.Feature)},
    {path:"feature/about",loadComponent:()=>import('./pages/about/about').then(m=>m.About)},
    {path:"Pricing",loadComponent:()=>import('./pages/pricing/pricing').then(m=>m.Pricing)},
    {path:"contact",loadComponent:()=>import('./pages/ccontact/ccontact').then(m=>m.Ccontact)},
    {path:'admin',loadComponent:()=>import('./pages/admin/main/main').then(m=>m.Main),
        loadChildren:()=>import('./pages/admin/admin.route').then(m=>m.Adminroutes)
    },
    {path:"course/:id"
        ,loadComponent:()=>import('./pages/course/course').then(m=>m.Course),
        loadChildren:()=>import('./pages/course/course.route').then(m=>m.CourseRouteChild)
    },
    {path:"**",loadComponent:()=>import('./pages/not-found/not-found').then(m=>m.NotFound)}

];
