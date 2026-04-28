import { Component, input } from '@angular/core';

@Component({
  selector: 'app-learn-compo',
  imports: [],
  templateUrl: './learn-compo.html',
  styleUrl: './learn-compo.css',
})
export class LearnCompo {
/** Pass data with @input */
value=input(0);
}
