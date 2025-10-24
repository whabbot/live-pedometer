type Coefficients = {
  alpha: [number, number, number];
  beta: [number, number, number];
};

class Filter {
  private static readonly COEFFICIENTS_LOW_0_HZ: Coefficients = {
    alpha: [1, -1.979133761292768, 0.979521463540373],
    beta: [0.000086384997973502, 0.000172769995947004, 0.000086384997973502],
  };

  private static readonly COEFFICIENTS_LOW_5_HZ: Coefficients = {
    alpha: [1, -1.80898117793047, 0.827224480562408],
    beta: [0.095465967120306, -0.172688631608676, 0.095465967120306],
  };

  private static readonly COEFFICIENTS_HIGH_1_HZ: Coefficients = {
    alpha: [1, -1.905384612118461, 0.910092542787947],
    beta: [0.953986986993339, -1.90750318091973, 0.953986986993339],
  };

  static low0Hz(data: number[]): number[] {
    return this.filter(data, this.COEFFICIENTS_LOW_0_HZ);
  }

  static low5Hz(data: number[]): number[] {
    return this.filter(data, this.COEFFICIENTS_LOW_5_HZ);
  }

  static high1Hz(data: number[]): number[] {
    return this.filter(data, this.COEFFICIENTS_HIGH_1_HZ);
  }

  private static filter(data: number[], coefficients: Coefficients): number[] {
    const filteredData: number[] = [0, 0];

    for (let i = 2; i < data.length; i++) {
      filteredData.push(
        coefficients.alpha[0] *
          (data[i] * coefficients.beta[0] +
            data[i - 1] * coefficients.beta[1] +
            data[i - 2] * coefficients.beta[2] -
            filteredData[i - 1] * coefficients.alpha[1] -
            filteredData[i - 2] * coefficients.alpha[2])
      );
    }

    return filteredData;
  }

  static nextLow5HzValue(rawData: number[], filteredData: number[]): number {
    return this.nextFilteredValue(
      rawData,
      filteredData,
      this.COEFFICIENTS_LOW_5_HZ
    );
  }

  static nextHigh1HzValue(rawData: number[], filteredData: number[]): number {
    return this.nextFilteredValue(
      rawData,
      filteredData,
      this.COEFFICIENTS_HIGH_1_HZ
    );
  }

  private static nextFilteredValue(
    rawData: number[],
    filteredData: number[],
    coefficients: Coefficients
  ): number {
    if (rawData.length < 3 || filteredData.length < 2) {
      return 0;
    }
    return (
      coefficients.alpha[0] *
      (rawData.at(-1)! * coefficients.beta[0] +
        rawData.at(-2)! * coefficients.beta[1] +
        rawData.at(-3)! * coefficients.beta[2] -
        filteredData.at(-1)! * coefficients.alpha[1] -
        filteredData.at(-2)! * coefficients.alpha[2])
    );
  }
}

export default Filter;
