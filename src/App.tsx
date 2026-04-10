/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Search, GraduationCap, Settings, RotateCcw, ChevronRight } from 'lucide-react';
import { Question, AppMode } from './types';
import AdminDashboard from './components/AdminDashboard';
import StudentExam from './components/StudentExam';

const SEED_QUESTIONS: Question[] = [
  {
    id: 1730000000001,
    text: "বলের একক কি?",
    subject: "Physics",
    optionA: "নিউটন",
    optionB: "প্যাসকেল",
    optionC: "জুল",
    optionD: "ওয়াট",
    correct: "A"
  },
  {
    id: 1730000000002,
    text: "পানির রাসায়নিক সংকেত কি?",
    subject: "Chemistry",
    optionA: "CO2",
    optionB: "H2O",
    optionC: "NaCl",
    optionD: "HCl",
    correct: "B"
  },
  {
    id: 1730000000003,
    text: "What does the acronym 'HTML' stand for in web development?",
    subject: "General",
    optionA: "HyperText Markup Language",
    optionB: "Home Tool Markup Language",
    optionC: "Hyperlink Text Management Language",
    optionD: "High Transfer Markup Language",
    correct: "A"
  }
];

export default function App() {
  const [mode, setMode] = useState<AppMode>('admin');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mcqExamQuestions');
    if (stored) {
      setQuestions(JSON.parse(stored));
    } else {
      setQuestions(SEED_QUESTIONS);
      localStorage.setItem('mcqExamQuestions', JSON.stringify(SEED_QUESTIONS));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('mcqExamQuestions', JSON.stringify(questions));
    }
  }, [questions, isLoaded]);

  const resetAllData = () => {
    if (confirm('Are you sure you want to reset all data? This will delete all your custom questions.')) {
      setQuestions(SEED_QUESTIONS);
      localStorage.setItem('mcqExamQuestions', JSON.stringify(SEED_QUESTIONS));
    }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/80 backdrop-blur-lg">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-x-3">
            <div className="w-9 h-9 bg-primary rounded-2xl flex items-center justify-center text-xl shadow-inner">
              📝
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-[-1px] font-display">QuizMaster Pro</h1>
              <p className="text-[10px] text-primary -mt-1 tracking-[1px] uppercase">Professional Exam Platform</p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex bg-white/10 rounded-3xl p-1 shadow-inner">
            <button
              onClick={() => setMode('admin')}
              className={`px-9 py-3.5 rounded-3xl text-sm font-semibold flex items-center gap-x-2 transition-all ${
                mode === 'admin' ? 'tab-active' : 'text-white/60 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              ADMIN DASHBOARD
            </button>
            <button
              onClick={() => setMode('student')}
              className={`px-9 py-3.5 rounded-3xl text-sm font-semibold flex items-center gap-x-2 transition-all ${
                mode === 'student' ? 'tab-active' : 'text-white/60 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              STUDENT EXAM
            </button>
          </div>

          {/* Right side info */}
          <div className="flex items-center gap-x-4">
            <button
              onClick={resetAllData}
              className="flex items-center gap-x-2 text-xs uppercase font-medium px-5 h-10 rounded-3xl border border-red-400/30 hover:border-red-400 text-red-400 hover:bg-red-400/10 cursor-pointer transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              RESET ALL
            </button>

            <div className="flex items-center bg-white/10 rounded-3xl pl-2 pr-5 py-1 gap-x-3 text-sm">
              <div className="w-8 h-8 bg-emerald-400 rounded-2xl flex items-center justify-center text-[#0A2540] font-bold">
                N
              </div>
              <div>
                <p className="font-medium">Nitun</p>
                <p className="text-xs text-emerald-300">Dhaka, BD</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-8 pb-8 pt-8">
        <AnimatePresence mode="wait">
          {mode === 'admin' ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AdminDashboard questions={questions} setQuestions={setQuestions} />
            </motion.div>
          ) : (
            <motion.div
              key="student"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StudentExam questions={questions} setMode={setMode} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
