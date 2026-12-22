import { Component,input,output } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
currentPage = input.required<number>();
totalPages = input.required<number>();
disableFlag=input.required<boolean>();
pageChnage=output<number>();
 nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.pageChnage.emit(this.currentPage() + 1);
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.pageChnage.emit(this.currentPage() - 1);
    }
  }
}
