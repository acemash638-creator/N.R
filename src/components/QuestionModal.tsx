import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Question, Subject } from '../types';

interface QuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: Question) => void;
  editingQuestion: Question | null;
}

export default function QuestionModal({ isOpen, onClose, onSave, editingQuestion }: QuestionModalProps) {
  const [formData, setFormData] = useState<Omit<Question, 'id'>>({
    text: '',
    subject: 'General',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correct: 'A'
  });

  useEffect(() => {
    if (editingQuestion) {
      setFormData({
        text: editingQuestion.text,
        subject: editingQuestion.subject,
        optionA: editingQuestion.optionA,
        optionB: editingQuestion.optionB,
        optionC: editingQuestion.optionC,
        optionD: editingQuestion.optionD,
        correct: editingQuestion.correct
      });
    } else {
      setFormData({
        text: '',
        subject: 'General',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        correct: 'A'
      });
    }
  }, [editingQuestion, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newQuestion: Question = {
      ...formData,
      id: editingQuestion ? editingQuestion.id : Date.now()
    };
    onSave(newQuestion);
  };

  const subjects: Subject[] = ['Physics', 'Chemistry', 'Biology', 'Math', 'Higher Math', 'General'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white text-[#0A2540] rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="px-10 pt-8 pb-10">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-semibold">{editingQuestion ? 'Edit Question' : 'Create New Question'}</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Subject and Question */}
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-1">
                      <label className="block text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value as Subject })}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-4 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
                        required
                      >
                        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">Question Text</label>
                      <input
                        type="text"
                        value={formData.text}
                        onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                        className="w-full rounded-2xl border border-slate-200 px-6 py-4 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-lg transition-all"
                        placeholder="Type your question here..."
                        required
                      />
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-2 gap-6">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                      <div key={opt}>
                        <label className="flex items-center gap-x-2 text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-emerald-100 text-emerald-600 rounded-2xl text-xs font-bold">
                            {opt}
                          </span>
                          Option {opt}
                        </label>
                        <input
                          type="text"
                          value={formData[`option${opt}` as keyof typeof formData] as string}
                          onChange={(e) => setFormData({ ...formData, [`option${opt}`]: e.target.value })}
                          required
                          className="w-full rounded-3xl border border-slate-200 px-6 py-5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Correct Answer */}
                  <div>
                    <label className="block text-sm font-medium text-slate-500 mb-4 uppercase tracking-wider">Correct Answer</label>
                    <div className="flex gap-4">
                      {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                        <label key={opt} className="cursor-pointer flex-1">
                          <input
                            type="radio"
                            name="correct-answer"
                            value={opt}
                            checked={formData.correct === opt}
                            onChange={() => setFormData({ ...formData, correct: opt })}
                            className="peer hidden"
                            required
                          />
                          <div className="peer-checked:bg-primary peer-checked:text-white border-2 border-slate-200 peer-checked:border-primary rounded-3xl px-6 py-6 text-center font-semibold transition-all hover:border-primary/50">
                            {opt}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-x-4 mt-12">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-8 h-12 text-slate-400 hover:text-slate-600 font-medium transition-all"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="px-10 h-12 bg-primary hover:bg-emerald-600 text-white rounded-3xl font-semibold shadow-lg shadow-primary/30 transition-all"
                  >
                    SAVE QUESTION
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
