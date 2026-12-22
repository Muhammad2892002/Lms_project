
 export interface Pagination<T>{
    items:T[],
    page:number,
    totalCount:number,
    totalPages:number
 }