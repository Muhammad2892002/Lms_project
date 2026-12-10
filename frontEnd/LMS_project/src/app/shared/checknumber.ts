import { Directive, HostListener } from '@angular/core';
import { ppid } from 'process';

@Directive({
  selector: '[appChecknumber]',
})
export class Checknumber {
     allowedKeys = [
      'Backspace',
      'Delete',
      'Tab',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End'
    ];
    keys=['c', 'v', 'x', 'a','z'];
 regEx = /^[0-9]*$/;
  @HostListener('keydown',['$event'])
  checkPhone(event:KeyboardEvent){
    console.log(event.key);
      if (event.ctrlKey && ['c', 'v', 'x', 'a'].includes(event.key.toLowerCase())) {
      console.log(true);
    }
    let isSupoortedKey=event.ctrlKey&&this.keys.includes(event.key.toLocaleLowerCase())
    
    if(!this.regEx.test(event.key) && !this.allowedKeys.includes(event.key) && !isSupoortedKey){
      event.preventDefault()
    }


  }
  @HostListener('paste',['$event'])
  checkpaster(eventObj:ClipboardEvent){
    eventObj.preventDefault();
    let pastedtxt=eventObj.clipboardData?.getData('text')??'';
   
    let filteredText:string =pastedtxt.replace(/[^0-9]/g, '');
    let input=eventObj.target as HTMLInputElement;
    input.value=filteredText;
    
    
    


  }
}
