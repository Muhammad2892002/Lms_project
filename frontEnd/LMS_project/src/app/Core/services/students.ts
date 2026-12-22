import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Pagination } from './Models/Pagination';

@Service()
export class Students {
    http=inject(HttpClient);
    private readonly BaseUrl=`${environment.BaseUrl}Students`;
    getAllStudents(page:number,pageSize:number){
       return this.http.get<Pagination<Student>>(this.BaseUrl,{
            params:{page:page,pagesize:pageSize}
        })
    }
}
export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
}