import { isNotNumber } from "./utils.ts";

type BmiCategory =
  | 'Underweight (severe thinness)'
  | 'Underweight (moderate thinness)'
  | 'Underweight (mild thinness)'
  | 'Normal (healthy weight)'
  | 'Overweight'
  | 'Obese Class I (Moderate)'
  | 'Obese Class II (Severe)'
  | 'Obese Class III (Very severe)';

interface BmiValues {
  height: number;
  weight: number;
}

const parseArguments = (args: string[]): BmiValues => {
  if (args.length < 4) throw new Error("Not enough arguments");
  if (args.length > 4) throw new Error("Too many arguments");

  if (isNotNumber(args[2]) || isNotNumber(args[3]))
    throw new Error("Provided values were not numbers!");

  return {
    height: Number(args[2]),
    weight: Number(args[3]),
  };
};

const calculateBmi = (height: number, weight: number): BmiCategory => {
  const bmi = weight / Math.pow(height / 100, 2);

  if (bmi < 16) return 'Underweight (severe thinness)';
  if (bmi < 17) return 'Underweight (moderate thinness)';
  if (bmi < 18.5) return 'Underweight (mild thinness)';
  if (bmi < 25) return 'Normal (healthy weight)';
  if (bmi < 30) return 'Overweight';
  if (bmi < 35) return 'Obese Class I (Moderate)';
  if (bmi < 40) return 'Obese Class II (Severe)';
  return 'Obese Class III (Very severe)';
};

if (process.argv[1] === import.meta.filename) {
  try {
    const { height, weight } = parseArguments(process.argv);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log("Error:", error.message);
    }
  }
}

export default calculateBmi;