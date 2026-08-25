import React from 'react';
import { User, Phone, Mail, Award, BookOpen, ExternalLink } from 'lucide-react';

const StudentCard = ({ student, onSelect }) => {
  // CGPA Color Badge Logic
  const getCgpaBadge = (cgpa) => {
    if (cgpa >= 8.5) {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
    if (cgpa >= 7.0) {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    }
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  // Branch Badge Logic
  const getBranchBadge = (branch) => {
    return branch === 'CSE'
      ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
      : 'bg-purple-500/10 text-purple-400 border-purple-500/30';
  };

  return (
    <div
      onClick={() => onSelect(student)}
      className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-amber-500/50 transition-all duration-200 cursor-pointer hover:scale-[1.01] group relative overflow-hidden"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getBranchBadge(student.branch)}`}>
              {student.branch}
            </span>
            <span className="text-xs font-mono text-slate-400">{student.rollNumber}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
            {student.fullName}
          </h3>
        </div>
        <div className={`px-3 py-1 rounded-xl text-sm font-extrabold border flex items-center gap-1 ${getCgpaBadge(student.cgpa)}`}>
          <Award className="w-3.5 h-3.5" />
          <span>{student.cgpa.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800/60 pt-3">
        <div className="flex items-center gap-2">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400">Parent:</span>
          <span className="font-medium text-slate-200">{student.parentsName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400">Phone:</span>
          <span className="font-mono text-slate-200">{student.phoneNumber}</span>
        </div>
        {student.email && (
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 truncate max-w-[200px]">{student.email}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-2 flex items-center justify-between text-xs text-slate-400 group-hover:text-amber-400 font-semibold transition-colors">
        <span className="flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" /> Semester {student.semester || 4}
        </span>
        <span className="flex items-center gap-1 group-hover:underline">
          View Details <ExternalLink className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};

export default StudentCard;
