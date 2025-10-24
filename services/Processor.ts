import { DeviceMotion } from "expo-sensors";
import Filter from "./Filter";

type Vector3D = [number, number, number];
export type DataPoint = [Vector3D, Vector3D];

export class Processor {
  private data: DataPoint[];
  private _dotProductData: number[] = [];
  private _filteredData: number[] = [];

  public static run(data: DataPoint[]): Processor {
    const processor = new Processor(data);
    processor.dotProduct();
    processor.filter();
    return processor;
  }

  private constructor(data: DataPoint[]) {
    this.data = data;
  }

  private dotProduct(): void {
    this._dotProductData = this.data.map(([a, b]) => {
      return (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / DeviceMotion.Gravity;
    });
  }

  private filter(): void {
    if (this._dotProductData.length === 0) {
      throw new Error("Must call dotProduct() before filter()");
    }
    this._filteredData = Filter.low5Hz(this._dotProductData);
    this._filteredData = Filter.high1Hz(this._filteredData);
  }

  public get dot_product_data(): number[] {
    return this._dotProductData;
  }

  public get filtered_data(): number[] {
    return this._filteredData;
  }
}

export default Processor;
