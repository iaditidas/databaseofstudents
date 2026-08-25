import React, { useEffect } from 'react';
import { X, Award, Phone, Mail, User, BookOpen, Calendar, ShieldCheck, Hash } from 'lucide-react';

const StudentModal = ({ student, isOpen, onClose, isLoading }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !student) return null;

  const getCgpaBadge = (cgpa) => {
    if (cgpa >= 8.5) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    if (cgpa >= 7.0) return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  const getBranchBadge = (branch) => {
    return branch === 'CSE'
      ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
      : 'bg-purple-500/10 text-purple-400 border-purple-500/30';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-lg overflow-hidden glass-panel rounded-3xl border border-slate-800 shadow-2xl transition-all scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="h-3 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-600"></div>

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isLoading ? (
          <div className="p-12 text-center text-slate-400">
            <div className="w-8 h-8 mx-auto border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p>Loading student details...</p>
          </div>
        ) : (
          <div className="p-6 md:p-8 space-y-6">
            {/* Top Identity Block */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getBranchBadge(student.branch)}`}>
                    {student.branch} Department
                  </span>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Hash className="w-3 h-3 text-amber-500" /> {student.rollNumber}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-100">{student.fullName}</h2>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Lovely University Verified Student
                </p>
              </div>

              {/* CGPA Badge */}
              <div className={`px-4 py-2 rounded-2xl border text-center ${getCgpaBadge(student.cgpa)}`}>
                <span className="text-xs uppercase font-bold text-slate-400 block">CGPA</span>
                <span className="text-xl font-black flex items-center justify-center gap-1">
                  <Award className="w-4 h-4" /> {student.cgpa.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Academic & Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-400" /> Parent / Guardian
                </span>
                <p className="text-sm font-semibold text-slate-100">{student.parentsName}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-blue-400" /> Contact Phone
                </span>
                <p className="text-sm font-mono font-semibold text-slate-100">{student.phoneNumber}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1 md:col-span-2">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-purple-400" /> Official Email Address
                </span>
                <p className="text-sm font-mono font-semibold text-slate-100">{student.email || `${student.fullName.toLowerCase().replace(/\s+/g, '.')}@lpu.in`}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Academic Semester
                </span>
                <p className="text-sm font-semibold text-slate-100">Semester {student.semester || 4}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" /> Record Created
                </span>
                <p className="text-xs font-mono text-slate-300">
                  {student.createdAt ? new Date(student.createdAt).toLocaleDateString() : '2026-08-25'}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold transition-colors cursor-pointer"
              >
                Close Modal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentModal;
