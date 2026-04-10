import React, { useState } from 'react';
import { Search, Plus, Trash2, Edit2 } from 'lucide-react';
import { Question, Subject } from '../types';
import QuestionModal from './QuestionModal';

interface AdminDashboardProps {
  questions: Question[];
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
}

export default function AdminDashboard({ questions, setQuestions }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<Subject | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === 'All' || q.subject === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  const stats = {
    total: questions.length,
    physics: questions.filter(q => q.subject === 'Physics').length,
    chemistry: questions.filter(q => q.subject === 'Chemistry').length,
    biology: questions.filter(q => q.subject === 'Biology').length,
    math: questions.filter(q => q.subject === 'Math').length,
    hmath: questions.filter(q => q.subject === 'Higher Math').length,
    general: questions.filter(q => q.subject === 'General').length,
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this question?')) {
      setQuestions(prev => prev.filter(q => q.id !== id));
    }
  };

  const handleEdit = (question: Question) => {
    setEditingQuestion(question);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingQuestion(null);
    setIsModalOpen(true);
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

  return (
    <div>
      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
        <div className="glass p-4 rounded-2xl border border-white/5">
          <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Total</p>
          <p className="text-2xl font-semibold text-white">{stats.total}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-phys/20">
          <p className="text-[10px] uppercase tracking-widest text-phys font-bold mb-1">Physics</p>
          <p className="text-2xl font-semibold text-phys">{stats.physics}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-chem/20">
          <p className="text-[10px] uppercase tracking-widest text-chem font-bold mb-1">Chemistry</p>
          <p className="text-2xl font-semibold text-chem">{stats.chemistry}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-bio/20">
          <p className="text-[10px] uppercase tracking-widest text-bio font-bold mb-1">Biology</p>
          <p className="text-2xl font-semibold text-bio">{stats.biology}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-math/20">
          <p className="text-[10px] uppercase tracking-widest text-math font-bold mb-1">Math</p>
          <p className="text-2xl font-semibold text-math">{stats.math}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-hmath/20">
          <p className="text-[10px] uppercase tracking-widest text-hmath font-bold mb-1">H. Math</p>
          <p className="text-2xl font-semibold text-hmath">{stats.hmath}</p>
        </div>
        <div className="glass p-4 rounded-2xl border border-white/10">
          <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">General</p>
          <p className="text-2xl font-semibold text-white/60">{stats.general}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight">Question Bank</h2>
          <p className="text-white/60">Manage MCQs • Data saved in browser</p>
        </div>

        {/* Search + Filter + Add */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search questions..."
              className="glass w-full sm:w-64 pl-12 py-4 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-white/40"
            />
            <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-white/40" />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as Subject | 'All')}
            className="glass px-6 py-4 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer min-w-[140px]"
          >
            <option value="All">All Subjects</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <button
            onClick={handleAdd}
            className="flex items-center gap-x-3 bg-primary hover:bg-emerald-600 px-8 h-12 rounded-3xl font-semibold text-base shadow-lg shadow-primary/40 transition-all w-full sm:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            NEW QUESTION
          </button>
        </div>
      </div>

      {/* Questions Grid */}
      {filteredQuestions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredQuestions.map((q) => (
            <div key={q.id} className="glass rounded-3xl p-8 question-card relative group">
              <div className="flex justify-between items-start mb-4">
                <span className={`subject-tag ${getSubjectTagClass(q.subject)}`}>{q.subject}</span>
                <div className="flex gap-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(q)}
                    className="p-2 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(q.id)}
                    className="p-2 hover:bg-red-500/20 rounded-xl text-white/60 hover:text-red-400 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-lg font-medium mb-6 line-clamp-3">{q.text}</p>
              <div className="space-y-2">
                {['A', 'B', 'C', 'D'].map((opt) => (
                  <div
                    key={opt}
                    className={`text-sm py-2 px-4 rounded-xl flex items-center gap-x-3 ${
                      q.correct === opt ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-white/5 text-white/40'
                    }`}
                  >
                    <span className="font-bold">{opt}</span>
                    <span className="truncate">{q[`option${opt}` as keyof Question]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center text-5xl mb-6">📪</div>
          <h3 className="text-3xl font-medium mb-2">No questions found</h3>
          <p className="max-w-xs text-white/60 mb-8">Try adjusting your search or add a new question.</p>
          <button
            onClick={handleAdd}
            className="flex items-center gap-x-3 bg-white text-[#0A2540] hover:bg-emerald-100 px-8 h-12 rounded-3xl font-semibold transition-all"
          >
            <Plus className="w-5 h-5" /> ADD NEW QUESTION
          </button>
        </div>
      )}

      <QuestionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={(q) => {
          if (editingQuestion) {
            setQuestions(prev => prev.map(item => item.id === q.id ? q : item));
          } else {
            setQuestions(prev => [...prev, q]);
          }
          setIsModalOpen(false);
        }}
        editingQuestion={editingQuestion}
      />
    </div>
  );
}
