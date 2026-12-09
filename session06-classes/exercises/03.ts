interface Shape {
  area(): number;
  describe(): string;
}

class Circle implements Shape {
  constructor(private _radius: number) {}
  area(): number {
    return Math.PI * this._radius ** 2;
  }
  describe(): string {
    return `Circle r=${this._radius}, area=${this.area().toFixed(1)}`;
  }
}

class Rectangle implements Shape {
  constructor(
    private _w: number,
    private _h: number,
  ) {}

  area(): number {
    return this._w * this._h;
  }
  describe(): string {
    return `Rect ${this._w}x${this._h}, area=${this.area()}`;
  }
}

function totalArea(shapes: Shape[]): number {
  return shapes.reduce((sum, shape) => (sum += shape.area()), 0);
}

// driver
const shapes: Shape[] = [new Circle(3), new Rectangle(4, 5)];
shapes.forEach((s) => console.log(s.describe()));
console.log(totalArea(shapes).toFixed(1)); // 48.3
