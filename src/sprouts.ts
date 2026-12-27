/** How many sprouts go on each plate. */
export function sproutsPerPlate(sprouts: number, plates: number): number {
  if (plates < 1) throw new RangeError("Somebody has to eat them");
  return Math.floor(sprouts / plates);
}
