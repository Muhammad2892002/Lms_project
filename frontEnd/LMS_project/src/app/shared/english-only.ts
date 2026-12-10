import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
   accepetedChar:string[]=['.',',','-','_','@'];
   regEx=/^[A-Za-z0-9 ]+$/;
   regExForPaste=/^[A-Za-z0-9 ., \-_@]$/;
  @HostListener('keydown',['$event'])
  onKeyDown(eventObj:KeyboardEvent){
    console.log(eventObj.key);
    let isEnglishLetter=this.regEx.test(eventObj.key);
    if(!isEnglishLetter && !this.accepetedChar.includes(eventObj.key)){
      eventObj.preventDefault();
    }
  }
@HostListener('paste', ['$event'])
processPaste(event: ClipboardEvent) {
  event.preventDefault();

  const value = event.clipboardData?.getData('text') ?? '';

  const filteredText = value.replace(/[^A-Za-z0-9 ., \-_@]/g, '');

  const input = event.target as HTMLInputElement;

  input.setRangeText(
    filteredText,
    input.selectionStart ?? input.value.length,
    input.selectionEnd ?? input.value.length,
    'end'
  );

  input.dispatchEvent(new Event('input', { bubbles: true }));
}
}
