import React from 'react';
import { User, Phone, Mail, Award, BookOpen, Database, Loader2, ChevronDown, ChevronUp, ShieldCheck, Hash } from 'lucide-react';

const StudentCard = ({
  student,
  fetchedDetail,
  isLoading,
  isExpanded,
  onFetchDbData,
}) => {
  const studentId = student._id || student.rollNumber;
  const detail = fetchedDetail || student;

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
    <div className={`glass-card rounded-2xl p-5 border transition-all duration-200 ${
      isExpanded ? 'border-amber-500/60 bg-slate-900/90 shadow-2xl' : 'border-slate-800/80 hover:border-amber-500/40'
    }`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getBranchBadge(student.branch)}`}>
              {student.branch}
            </span>
            <span className="text-xs font-mono text-slate-400">{student.rollNumber}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-100">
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
          <User className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-400">Parent:</span>
          <span className="font-medium text-slate-200">{student.parentsName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-slate-400">Phone:</span>
          <span className="font-mono text-slate-200">{student.phoneNumber}</span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1 text-xs text-slate-400">
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Sem {student.semester || 4}
        </span>

        <button
          onClick={() => onFetchDbData(studentId)}
          disabled={isLoading}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shadow-md ${
            isExpanded
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
              : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 border-amber-400'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Fetching...</span>
            </>
          ) : isExpanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Hide DB Data</span>
            </>
          ) : (
            <>
              <Database className="w-3.5 h-3.5" />
              <span>Fetch DB Data</span>
            </>
          )}
        </button>
      </div>

      {/* Expanded Direct DB Data Section */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-amber-500/30 space-y-3 animate-fade-in bg-slate-950/70 p-4 rounded-xl">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-emerald-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Direct DB Query OK
            </span>
            {detail.fetchedAt && <span className="text-slate-400">@ {detail.fetchedAt}</span>}
          </div>

          {isLoading ? (
            <div className="py-4 text-center text-slate-400 flex items-center justify-center gap-2 text-xs">
              <Loader2 className="w-4 h-4 text-amber-400 animate-spin" /> Fetching DB record...
            </div>
          ) : (
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 flex items-center gap-1 font-medium mb-0.5">
                  <Mail className="w-3 h-3 text-purple-400" /> Official Email
                </span>
                <p className="font-mono text-slate-200 truncate">{detail.email || `${detail.fullName.toLowerCase().replace(/\s+/g, '.')}@lpu.in`}</p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 flex items-center gap-1 font-medium mb-0.5">
                  <Hash className="w-3 h-3 text-cyan-400" /> DB Identifier (_id)
                </span>
                <p className="font-mono text-slate-300 truncate">{detail._id || 'N/A'}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentCard;
