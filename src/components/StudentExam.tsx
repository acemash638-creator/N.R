import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Timer, Trophy, RotateCcw, LayoutDashboard, Home, CheckCircle2, XCircle } from 'lucide-react';
import { Question, UserAnswer, AppMode, Subject } from '../types';

interface StudentExamProps {
  questions: Question[];
  setMode: (mode: AppMode) => void;
}

type QuizState = 'home' | 'active' | 'results';

export default function StudentExam({ questions, setMode }: StudentExamProps) {
  const [quizState, setQuizState] = useState<QuizState>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'All'>('All');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startQuiz = () => {
    const pool = selectedSubject === 'All' 
      ? questions 
      : questions.filter(q => q.subject === selectedSubject);

    if (pool.length === 0) {
      alert(`No questions available for ${selectedSubject}. Please add some in the Admin Dashboard.`);
      return;
    }
    
    // Shuffle and set questions
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setExamQuestions(shuffled);
    setUserAnswers(shuffled.map(q => ({ questionId: q.id, selectedOption: null })));
    setCurrentIndex(0);
    
    // 60 seconds per question
    const totalTime = shuffled.length * 60;
    setTimeRemaining(totalTime);
    setStartTime(Date.now());
    setQuizState('active');
  };

  useEffect(() => {
    if (quizState === 'active' && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            finishQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option: 'A' | 'B' | 'C' | 'D') => {
    setUserAnswers(prev => prev.map((ans, idx) => 
      idx === currentIndex ? { ...ans, selectedOption: option } : ans
    ));
  };

  const nextQuestion = () => {
    if (currentIndex < examQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const finishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setQuizState('results');
  };

  const calculateScore = () => {
    let correct = 0;
    userAnswers.forEach((ans, idx) => {
      if (ans.selectedOption === examQuestions[idx].correct) {
        correct++;
      }
    });
    return {
      correct,
      total: examQuestions.length,
      percentage: Math.round((correct / examQuestions.length) * 100)
    };
  };

  const getReviewData = () => {
    return examQuestions.map((q, idx) => ({
      question: q,
      userAnswer: userAnswers[idx].selectedOption,
      isCorrect: userAnswers[idx].selectedOption === q.correct
    }));
  };

  const restartQuiz = () => {
    setQuizState('home');
  };

  const getSubjectTagClass = (subject: string) => {
    switch (subject) {
      case 'Physics': return 'tag-phys';
      case 'Chemistry': return 'tag-chem';
      case 'Biology': return 'tag-bio';
      case 'Math': return 'tag-math';
      case 'Higher Math': return 'tag-hmath';
      default: return 'tag-general';
    }
  };

  const subjects: Subject[] = ['Physics', 'Chemistry', 'Biology', 'Math', 'Higher Math', 'General'];

  if (quizState === 'home') {
    const availableCount = selectedSubject === 'All' 
      ? questions.length 
      : questions.filter(q => q.subject === selectedSubject).length;

    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-180px)] py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full text-center"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-teal-400 text-6xl mb-10 shadow-2xl">
            🎯
          </div>
          
          <h2 className="text-6xl font-semibold tracking-[-2px] mb-4 font-display">Ready to take the exam?</h2>
          <p className="text-2xl text-white/70 mb-12">Professional MCQ test with real-time timer and instant results</p>
          
          <div className="glass p-8 rounded-3xl mb-12 text-left">
            <label className="block text-[10px] uppercase tracking-[2px] text-white/40 font-bold mb-4">Select Subject</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setSelectedSubject('All')}
                className={`px-4 py-3 rounded-2xl text-sm font-semibold border transition-all ${
                  selectedSubject === 'All' ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                All Subjects
              </button>
              {subjects.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSubject(s)}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold border transition-all ${
                    selectedSubject === s ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center bg-white/10 rounded-3xl px-8 py-4 mb-12 gap-x-8">
            <div className="text-center">
              <div className="text-5xl font-semibold text-primary">{availableCount}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Questions</div>
            </div>
            <div className="h-12 w-px bg-white/30"></div>
            <div className="text-center">
              <div className="text-5xl font-semibold text-primary">{formatTime(availableCount * 60)}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Time limit</div>
            </div>
          </div>
          
          <button
            onClick={startQuiz}
            className="flex items-center justify-center mx-auto gap-x-4 bg-gradient-to-r from-primary to-teal-400 text-white text-2xl font-semibold px-16 h-20 rounded-3xl shadow-2xl shadow-primary/50 hover:scale-105 transition-all active:scale-95"
          >
            START THE EXAM
            <ChevronRight className="w-8 h-8" />
          </button>
          
          <p className="text-white/40 text-sm mt-8">Questions will be shuffled • 60 seconds per question • Auto-submit on timer end</p>
        </motion.div>
      </div>
    );
  }

  if (quizState === 'active') {
    const currentQuestion = examQuestions[currentIndex];
    const currentAnswer = userAnswers[currentIndex];

    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-x-8">
            <button
              onClick={() => {
                if (confirm('Are you sure you want to exit the exam? Your progress will be lost.')) {
                  setQuizState('home');
                }
              }}
              className="flex items-center text-white/70 hover:text-red-400 text-sm font-medium transition-all"
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> EXIT EXAM
            </button>
            
            <div className="flex items-baseline">
              <span className="text-5xl font-semibold text-primary">{currentIndex + 1}</span>
              <span className="text-white/40 text-3xl mx-3">/</span>
              <span className="text-3xl font-medium text-white/70">{examQuestions.length}</span>
            </div>
          </div>
          
          {/* Timer */}
          <div className="flex items-center gap-x-3 bg-red-500/10 border border-red-500/20 px-8 h-14 rounded-3xl font-mono text-4xl font-semibold text-red-500">
            <Timer className="w-8 h-8" />
            {formatTime(timeRemaining)}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass rounded-3xl p-10 mb-8"
          >
            <div className="mb-6">
              <span className={`subject-tag ${getSubjectTagClass(currentQuestion.subject)}`}>{currentQuestion.subject}</span>
            </div>
            <p className="text-2xl leading-tight font-medium mb-12">{currentQuestion.text}</p>
            
            <div className="grid grid-cols-1 gap-4">
              {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleOptionSelect(opt)}
                  className={`flex items-center gap-x-6 p-6 rounded-2xl border-2 transition-all text-left ${
                    currentAnswer.selectedOption === opt
                      ? 'option-selected border-primary'
                      : 'border-white/10 hover:border-white/30 bg-white/5'
                  }`}
                >
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${
                    currentAnswer.selectedOption === opt ? 'bg-primary text-white' : 'bg-white/10 text-white/60'
                  }`}>
                    {opt}
                  </span>
                  <span className="text-xl">{currentQuestion[`option${opt}` as keyof Question]}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevQuestion}
            disabled={currentIndex === 0}
            className={`flex items-center gap-x-3 px-8 h-14 rounded-3xl text-lg font-medium transition-all ${
              currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <ChevronLeft className="w-6 h-6" /> PREVIOUS
          </button>
          
          <div className="flex gap-x-3">
            {examQuestions.map((_, idx) => (
              <div
                key={idx}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-primary w-6' : userAnswers[idx].selectedOption ? 'bg-primary/40' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={nextQuestion}
            className="flex items-center gap-x-3 px-8 h-14 bg-primary hover:bg-emerald-600 rounded-3xl text-lg font-medium transition-all active:scale-95"
          >
            {currentIndex === examQuestions.length - 1 ? 'FINISH' : 'NEXT'}
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  if (quizState === 'results') {
    const score = calculateScore();
    const review = getReviewData();
    const timeTaken = formatTime(examQuestions.length * 60 - timeRemaining);

    return (
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-6 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-3xl mb-4 uppercase tracking-widest">
            Exam Complete
          </div>
          <h2 className="text-6xl font-semibold mb-2 font-display">আপনার স্কোর</h2>
          
          <div className="mt-8 flex justify-center">
            <div className="glass rounded-3xl px-16 py-10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <div className="text-primary text-[10px] font-bold tracking-[4px] mb-1 uppercase">Final Score</div>
              <div className="text-[92px] leading-none font-semibold text-white mb-2">{score.percentage}%</div>
              <div className="text-2xl text-white/70 font-medium">
                {score.correct} out of {score.total} correct
              </div>
              <div className="mt-6 text-sm text-white/40 flex items-center justify-center gap-x-2">
                <Timer className="w-4 h-4" /> Completed in {timeTaken}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Review Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-x-4">
            <span className="uppercase tracking-widest text-sm text-white/40">Detailed Review</span>
            <span className="flex-1 h-px bg-white/10"></span>
          </h3>
          
          <div className="space-y-6">
            {review.map((item, idx) => (
              <div key={idx} className="glass rounded-3xl p-8 border border-white/5">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-x-4">
                    <span className="text-2xl font-bold text-white/20">#{idx + 1}</span>
                    <div className="flex flex-col gap-y-2">
                      <span className={`subject-tag w-fit ${getSubjectTagClass(item.question.subject)}`}>{item.question.subject}</span>
                      <p className="text-xl font-medium">{item.question.text}</p>
                    </div>
                  </div>
                  {item.isCorrect ? (
                    <div className="flex items-center gap-x-2 text-primary bg-primary/10 px-4 py-2 rounded-2xl text-sm font-bold">
                      <CheckCircle2 className="w-4 h-4" /> CORRECT
                    </div>
                  ) : (
                    <div className="flex items-center gap-x-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-2xl text-sm font-bold">
                      <XCircle className="w-4 h-4" /> INCORRECT
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                    const isCorrect = item.question.correct === opt;
                    const isUserChoice = item.userAnswer === opt;
                    
                    let bgColor = 'bg-white/5';
                    let borderColor = 'border-transparent';
                    let textColor = 'text-white/60';
                    
                    if (isCorrect) {
                      bgColor = 'bg-primary/20';
                      borderColor = 'border-primary/30';
                      textColor = 'text-primary';
                    } else if (isUserChoice && !isCorrect) {
                      bgColor = 'bg-red-500/20';
                      borderColor = 'border-red-500/30';
                      textColor = 'text-red-400';
                    }

                    return (
                      <div
                        key={opt}
                        className={`flex items-center gap-x-4 p-4 rounded-2xl border transition-all ${bgColor} ${borderColor} ${textColor}`}
                      >
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                          isCorrect ? 'bg-primary text-white' : isUserChoice ? 'bg-red-50 text-white' : 'bg-white/10'
                        }`}>
                          {opt}
                        </span>
                        <span className="font-medium">{item.question[`option${opt}` as keyof Question]}</span>
                        {isCorrect && <CheckCircle2 className="w-4 h-4 ml-auto" />}
                        {isUserChoice && !isCorrect && <XCircle className="w-4 h-4 ml-auto" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex justify-center gap-x-6 mt-12 mb-20">
          <button
            onClick={restartQuiz}
            className="px-10 h-14 bg-white/10 hover:bg-white/20 rounded-3xl font-semibold flex items-center gap-x-3 transition-all"
          >
            <RotateCcw className="w-5 h-5" /> আবার চেষ্টা করুন
          </button>
          <button
            onClick={() => setMode('admin')}
            className="px-10 h-14 bg-primary hover:bg-emerald-600 rounded-3xl font-semibold flex items-center gap-x-3 transition-all shadow-lg shadow-primary/30"
          >
            <LayoutDashboard className="w-5 h-5" /> MANAGE QUESTIONS
          </button>
          <button
            onClick={() => setQuizState('home')}
            className="px-10 h-14 bg-white text-[#0A2540] hover:bg-emerald-100 rounded-3xl font-semibold flex items-center gap-x-3 transition-all"
          >
            <Home className="w-5 h-5" /> BACK TO HOME
          </button>
        </div>
      </div>
    );
  }

  return null;
}
