import { Pipe, PipeTransform } from '@angular/core';
import{course} from '../../Core/services/course-service';

@Pipe({
  name: 'status',

  
})
export class StatusPipe implements PipeTransform {
  transform(value: boolean, ...args: unknown[]): string {
    console.log("excuted");
    return value?'Active':'InActive';
  }
}
