import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { TopStrip } from '../top-strip/top-strip';
import { MainadminPage } from '../mainadmin-page/mainadmin-page';
import { Student, Students } from '../../../Core/services/students';
import { Pagination } from '../../../pagination/pagination';
import { finalize } from 'rxjs';

@Component({
  imports: [Pagination],
  selector: 'app-course',
  styleUrl: './course.css',
  templateUrl: './course.html',
})
export class Course implements OnInit {
  ngOnInit(): void {
    this.loadStudents(1,5);
  }
    AllStds=signal<Student[]>([]);
  page=signal(1);
  totalCount=signal(0);
  totalPages=signal(0);
  errorFlag=signal(false);
  errorMessage=signal('');
  isLoading=signal(false);
  disablePagination=signal(false);

  stdService=inject(Students);
  loadStudents(page: number=1, pageSize: number=5){
    this.AllStds.set([]);
    this.isLoading.set(true);
    this.disablePagination.set(true);
      this.errorFlag.set(false);
    this.stdService.getAllStudents(page,pageSize).pipe(
      finalize(()=>{this.isLoading.set(false),this.disablePagination.set(false)})
    ).subscribe({
         next:(data:any)=>{
          this.AllStds.set(data.items);
          this.totalCount.set(data.totalCount);
          this.totalPages.set(data.totalPages);
          this.page.set(data.page);
          this.errorFlag.set(false);
        
            
          

          


         },
      error:(err:any)=>{
        this.errorMessage.set('')
        this.errorFlag.set(true);
        console.log(err);
        this.errorMessage.set(` there is an error while getting the students `)
      }
    })


  }
}
