import { Component, signal, computed  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LearnInterpolation } from '../learn-interpolation/learn-interpolation';

@Component({
  selector: 'app-root',
  imports: [LearnInterpolation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //Writable signals
  // một wrapper (bọc) xung quanh một giá trị, 
  // có khả năng thông báo cho Angular biết khi giá trị thay đổi 
    // ✅ Signal — theo dõi số lượng sản phẩm
    itemCount=signal(23);
    // itemCount = 0;

  // ✅ computed — tự động tính lại khi itemCount thay đổi
  // Quy tắc: Muốn dùng computed()thì dữ liệu bên trong bắt buộc phải là Signal
  totalPrice = computed(() => this.itemCount() * 250000);
  // totalPrice=computed(()=>this.itemCount*250000);

  addItem() {
    this.itemCount.update(count => count + 1); // Tăng thêm 1
  }

  removeItem() {
     // Giảm 1, không âm
     this.itemCount.update(count => Math.max(0, count - 1));  
  }

  clearCart() {
    // this.itemCount=0;
     this.itemCount.set(0); // Reset về 0
  }
}
