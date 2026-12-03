import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random implements OnInit {
  myNumber!: number;
  @Input() max: number = 10;

  ngOnInit(): void {
  }

  btnClick() {
    this.myNumber = Math.floor(Math.random() * this.max);
  }

  isSmallerThanHalf(): boolean {
    return this.myNumber < this.max / 2;
  }

}
