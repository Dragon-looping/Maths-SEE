import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildMixed20Selection,
  buildUnitQuizSelection,
  createQuiz,
  evaluateQuiz,
  getEligibleUnitQuestions,
  lockAnswer,
} from '../src/engine/examEngine.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bank = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../src/data/questions.json'), 'utf8')
);

test('Question bank contains 100 unique eligible questions across 5 units (20 each)', () => {
  assert.equal(bank.questions.length, 100);
  const ids = new Set(bank.questions.map((q) => q.id));
  assert.equal(ids.size, 100);

  for (let u = 1; u <= 5; u++) {
    const eligible = getEligibleUnitQuestions(bank, u);
    assert.equal(eligible.length, 20, `Unit ${u} must have 20 eligible questions`);
    for (const q of eligible) {
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      assert.ok(q.explanation.length > 10);
      assert.ok(q.formula.length > 0);
    }
  }
});

test('All 6 quiz options return 20 randomized unique questions per attempt', () => {
  for (const unit of [1, 2, 3, 4, 5]) {
    const ids = buildUnitQuizSelection(bank, unit);
    assert.equal(ids.length, 20);
    assert.equal(new Set(ids).size, 20);
  }

  const qMap = new Map(bank.questions.map((q) => [q.id, q]));
  for (let run = 0; run < 10; run++) {
    const { questionIds, shortages } = buildMixed20Selection(bank);
    assert.equal(shortages.length, 0);
    assert.equal(questionIds.length, 20);
    assert.equal(new Set(questionIds).size, 20);

    const counts = new Map();
    for (const id of questionIds) {
      const q = qMap.get(id);
      counts.set(q.unit, (counts.get(q.unit) ?? 0) + 1);
    }
    for (let u = 1; u <= 5; u++) {
      assert.equal(counts.get(u), 4, `Run ${run}: Unit ${u} must have exactly 4 questions`);
    }
  }
});

test('First-answer locking prevents overwriting a selected answer', () => {
  const { questionIds } = buildMixed20Selection(bank);
  let quiz = createQuiz({
    title: 'Mixed 20 — Stratified Examination',
    kind: 'mixed-20',
    questionIds,
  });

  const qMap = new Map(bank.questions.map((q) => [q.id, q]));
  const firstId = questionIds[0];
  const q = qMap.get(firstId);
  const wrongIdx = (q.correctIndex + 1) % 4;

  // First selection is wrong
  quiz = lockAnswer(quiz, firstId, wrongIdx);
  assert.equal(quiz.answers[firstId], wrongIdx);

  // Attempting to overwrite with correct answer (e.g., via click or keyboard) must be ignored
  const afterAttempt = lockAnswer(quiz, firstId, q.correctIndex);
  assert.equal(afterAttempt.answers[firstId], wrongIdx);
  assert.strictEqual(afterAttempt, quiz);
});

test('Quiz evaluation awards 1 mark per correct answer with no negative marking and matches locked answers', () => {
  const { questionIds } = buildMixed20Selection(bank);
  let quiz = createQuiz({
    title: 'Mixed 20 — Stratified Examination',
    kind: 'mixed-20',
    questionIds,
  });

  const qMap = new Map(bank.questions.map((q) => [q.id, q]));
  // Answer 12 correctly, 5 incorrectly (and attempt to change them), leave 3 unattempted
  questionIds.forEach((id, idx) => {
    const q = qMap.get(id);
    if (idx < 12) {
      quiz = lockAnswer(quiz, id, q.correctIndex);
    } else if (idx < 17) {
      quiz = lockAnswer(quiz, id, (q.correctIndex + 1) % 4);
      quiz = lockAnswer(quiz, id, q.correctIndex); // must stay locked on wrong answer
    }
  });

  const result = evaluateQuiz(quiz, bank);
  assert.equal(result.score, 12);
  assert.equal(result.total, 20);
  assert.equal(result.percentage, 60);
  assert.equal(result.correctCount, 12);
  assert.equal(result.incorrectCount, 5);
  assert.equal(result.unattemptedCount, 3);
  assert.equal(result.correctCount + result.incorrectCount + result.unattemptedCount, result.total);
});
