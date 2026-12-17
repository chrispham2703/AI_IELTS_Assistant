/**
 * IELTS scoring rules: pure functions, no AI, no database.
 * Official reference: https://ielts.org (band score guidance)
 *
 * 🧑‍💻 YOUR TASK: implement the functions below so `npm test` passes.
 * Rules: don't change the tests to make them pass; change the code.
 */

export type Band = number; // 0–9 in steps of 0.5

export type SkillBands = {
  listening: Band;
  reading: Band;
  writing: Band;
  speaking: Band;
};

export type RawScoredSkill = "listening" | "reading_academic" | "reading_general";

/** True if `value` is a legal IELTS band: 0–9 in steps of 0.5. */
export function isValidBand(value: number): boolean {
  throw new Error("Not implemented");
}

/**
 * Overall band = mean of the 4 skills, rounded to the nearest 0.5
 * (ties go UP: x.25 → x.5, x.75 → x+1).
 * Throws a RangeError if any band is invalid.
 */
export function overallBand(bands: SkillBands): Band {
  throw new Error("Not implemented");
}

/**
 * Converts a raw score (0–40 correct answers) to a band.
 * Throws a RangeError if raw is not an integer from 0 to 40.
 * Hint: a lookup table (data) is easier to test and change than a pile of if-statements.
 */
export function rawScoreToBand(raw: number, skill: RawScoredSkill): Band {
  throw new Error("Not implemented");
}
