import { Component } from '@angular/core';

@Component({
  selector: 'app-learn-interpolation',
  imports: [],
  templateUrl: './learn-interpolation.html',
  styleUrl: './learn-interpolation.css',
})
export class LearnInterpolation {
  /**
   * Interpolation trong Angular là cú pháp dùng {{ ... }}
   *  để hiển thị dữ liệu từ component (TypeScript)
   *  ra giao diện HTML (template).
   */
  ten:string="dfdfdf"

  getName(a:number,b:number){

    return a+b;
  }
}
