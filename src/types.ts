export type Subject = 'Physics' | 'Chemistry' | 'Biology' | 'Math' | 'Higher Math' | 'General';

export interface Question {
  id: number;
  text: string;
  subject: Subject;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correct: 'A' | 'B' | 'C' | 'D';
}

export type AppMode = 'admin' | 'student';

export interface UserAnswer {
  questionId: number;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
}
