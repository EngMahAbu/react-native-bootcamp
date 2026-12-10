abstract class Vehicle {
  abstract fuelEfficency(): number;
  range(tankLiters: number): number {
    return tankLiters * this.fuelEfficency();
  }
}

class Car extends Vehicle {
  fuelEfficency(): number {
    return 0.9;
  }
}

class Truck extends Vehicle {
  fuelEfficency(): number {
    return 0.7;
  }
}
