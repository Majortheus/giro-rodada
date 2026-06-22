import { faker } from "@/libs/faker";

export const randomDelayTime = (min: number, max: number) => faker.number.int({ min, max });

export const delay = (min: number, max?: number) => {
  const delayTime = max ? randomDelayTime(min, max) : min;
  return new Promise((resolve) => setTimeout(resolve, delayTime));
};
