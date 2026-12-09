class Product {
  // readonly _id: string;
  public title: string;
  private _price: number;

  constructor(title: string, price: number) {
    this.title = title;
    this._price = price;
  }

  get price(): number {
    return this._price;
  }

  get priceWithTax(): number {
    return this._price * 1.14;
  }

  set price(price: number) {
    if (price < 0) throw new Error("Cannot be negative!");
    this._price = price;
  }
}

// driver
const p = new Product("Phone", 900);
p.price = 1000;
console.log(p.price, p.priceWithTax); // 1000 1140
