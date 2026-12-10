import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [FormsModule],
  selector: 'app-employee-bonusform',
  styleUrl: './employee-bonusform.css',
  templateUrl: './employee-bonusform.html',
})
export class EmployeeBonusform {

   name: string = '';
  email: string = '';
  salary: number = 0;

  bonus: number = 0;
  finalSalary: number = 0;

  clearForm(): void {
    this.name = '';
    this.email = '';
    this.salary = 0;
    this.bonus = 0;
    this.finalSalary = 0;
  }

 applyBonus(): void {
  this.finalSalary = Number(this.salary) + Number(this.bonus);
}
}
