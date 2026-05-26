import { Component, ChangeDetectorRef } from '@angular/core';
import { Card } from "../../component/card/card";
import { FakeApi } from '../../fake-api';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data: any[] = [];

  constructor(
    private api: FakeApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.api.getFakeProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}