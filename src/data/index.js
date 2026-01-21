import { hsk1 } from "./hsk1";
import { hsk2 } from "./hsk2";
import { hsk3 } from "./hsk3";

// Combine all levels
export const allWords = [...hsk1, ...hsk2, ...hsk3];

// Optional: export by level
export const hskLevels = {
  hsk1,
  hsk2,
  hsk3
};
