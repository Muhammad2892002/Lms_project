import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { TopStrip } from '../top-strip/top-strip';
import { MainadminPage } from '../mainadmin-page/mainadmin-page';
import { Student, Students } from '../../../Core/services/students';


@Component({
  imports: [RouterOutlet, RouterLinkWithHref,Sidebar,TopStrip,MainadminPage],
  selector: 'app-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class Main {
  AllStds=signal<Student[]>([]);
  page=signal(1);
  totalCount=signal(1);
  totalPages=signal(1);

  stdService=inject(Students);
  loadStudents(page: number=1, pageSize: number=10){
    this.stdService.getAllStudents(page,pageSize).subscribe({
         next:(data:any)=>{
          console.log(data);

          


         },
      error:(err:any)=>{console.log(err)}
    })


  }
  

}
