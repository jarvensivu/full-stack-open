import { isNotNumber } from "./utils.ts";

type Rating = 1 | 2 | 3;

const RatingDescription = {
  1: "You can do better!",
  2: "Not too bad but could be better!",
  3: "Good job!",
} as const;

interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

interface ExerciseValues {
  dailyExerciseHours: number[];
  targetAmount: number;
}

const parseArguments = (args: string[]): ExerciseValues => {
  const rawData = args.splice(2);

  const processedData: number[] = [];

  for (const data of rawData) {
    if (isNotNumber(data)) throw new Error("Provided values were not numbers!");
    processedData.push(Number(data));
  }

  return {
    dailyExerciseHours: processedData.slice(0, -1),
    targetAmount: processedData[processedData.length - 1],
  };
};

const calculateRating = (average: number, target: number): Rating => {
  if (average < (target / 2)) return 1;
  if (average < target) return 2;
  return 3;
};

const getDesciption = (rating: Rating): string => {
  switch (rating) {
    case 1:
      return RatingDescription[1];
    case 2:
      return RatingDescription[2];
    case 3:
      return RatingDescription[3];
    default:
      throw new Error("Invalid rating!");
  }
};

const calculateExercises = (dailyExerciseHours: number[], target: number ): Result => {
  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter(hours => hours > 0).length;
  const average = dailyExerciseHours.reduce((a, b) => a + b, 0) / periodLength;
  const success = average >= target;
  const rating = calculateRating(average, target);
  const ratingDescription = getDesciption(rating);

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

if (process.argv[1] === import.meta.filename){
  try {
    const { dailyExerciseHours, targetAmount } = parseArguments(process.argv);
    console.log(calculateExercises(dailyExerciseHours, targetAmount));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log("Error:", error.message);
    }
  }
}

export default calculateExercises;