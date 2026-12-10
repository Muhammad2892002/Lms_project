import { Pipe, PipeTransform } from '@angular/core';
import { course } from '../../pages/feature/feature';

@Pipe({
  name: 'status',

  
})
export class StatusPipe implements PipeTransform {
  transform(value: boolean, ...args: unknown[]): string {
    console.log("excuted");
    return value?'Active':'InActive';
  }
}
