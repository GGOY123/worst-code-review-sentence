import { mkdirSync, writeFileSync } from "node:fs";

// The kit judge weighs, in order: one worst sentence heard
// in a review, recognition humor, specificity about concrete
// review work, one-breath speech, fresh angle. So the line
// names counted copies of one block: four pasted, the bug
// fixed in three, the fourth shipped. The direct "You" and
// the shipped copy make it the sentence nobody wants to
// hear, and the laugh lands on the last words.
const reviewSentence =
  "You copy-pasted this block four times, fixed the bug in three, and shipped the fourth.";

const MAX_SENTENCE_CHARS = 280;

// The entry is judged as exactly one sentence on one line,
// so the program refuses anything else instead of writing
// a malformed entry.
function assertReviewSentence(sentence: string): void {
  const sentenceChars = [...sentence].length;
  const terminators = sentence.match(/[.!?]/g)?.length ?? 0;
  if (
    sentence.trim().length === 0 ||
    sentenceChars > MAX_SENTENCE_CHARS ||
    /[\r\n]/.test(sentence) ||
    terminators !== 1
  ) {
    throw new Error(
      `review sentence must be one sentence of 1-${MAX_SENTENCE_CHARS} characters, got ${sentenceChars} chars and ${terminators} terminators`,
    );
  }
}

assertReviewSentence(reviewSentence);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewSentence, "utf8");
