import Filter from "./Filter";

type SourceData = number[][][];
type ParsedData = number[][][];

export class Parser {
  public data: SourceData;
  public parsedData!: ParsedData;

  public static run(data: any): Parser {
    const parser = new Parser(data);
    parser.parse();
    return parser;
  }

  private constructor(data: any) {
    this.data = data;
  }

  private parse(): void {
    const allLengthsValid = this.data.every((group: number[][]) =>
      group.every((point: number[]) => point.length === 3)
    );

    if (!allLengthsValid) {
      throw new Error("Bad Input. Ensure data is properly formatted.");
    }

    // [
    //    [ x1, x2, x3 ],
    //    [ y1, y2, y3 ],
    //    [ z1, z2, z3 ],
    //]
    const transposed = this.data
      .flat()
      .reduce(
        (acc: number[][], point: number[]) =>
          point.map((val, i) => [...(acc[i] || []), val]),
        [] as number[][]
      );

    // [
    //    { user: [x1_user, x2_user, x3_user], grav: [x1_gravity, x2_gravity, x3_gravity] },
    //    { user: [y1_user, y2_user, y3_user], grav: [y1_gravity, y2_gravity, y3_gravity] },
    //    { user: [z1_user, z2_user, z3_user], grav: [z1_gravity, z2_gravity, z3_gravity] },
    //]
    const filteredAccl = transposed.map((totalAccl: number[]) => {
      const grav = Filter.low0Hz(totalAccl);
      const user = totalAccl.map((val, i) => val - grav[i]);
      return { user, grav };
    });

    // [
    //    [ [x1_user, y1_user, z1_user], [x1_gravity, y1_gravity, z1_gravity] ],
    //    [ [x2_user, y2_user, z2_user], [x2_gravity, y2_gravity, z2_gravity] ],
    //    [ [x3_user, y3_user, z3_user], [x3_gravity, y3_gravity, z3_gravity] ],
    //]
    this.parsedData = Array.from({ length: this.data.length }, (_, i) => {
      const user = filteredAccl.map((entry) => entry.user[i]);
      const grav = filteredAccl.map((entry) => entry.grav[i]);
      return [user, grav];
    });
  }

  public get parsed_data(): ParsedData {
    return this.parsedData;
  }
}
