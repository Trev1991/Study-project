import { STATUSES } from "../data/phenomena";

export function getRandomStatus() {
  const index = Math.floor(Math.random() * STATUSES.length);
  return STATUSES[index];
}
