import React from 'react';
import { Award, User, Phone, Mail, BookOpen, Database, Loader2, ChevronDown, ChevronUp, ShieldCheck, Hash, Calendar } from 'lucide-react';

const StudentTable = ({
  students,
  fetchedDetails = {},
  loadingDetails = {},
  expandedIds = {},
  onFetchDbData,
  onToggleExpand,
}) => {
  const getCgpaBadge = (cgpa) => {
    if (cgpa >= 8.5) {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
    if (cgpa >= 7.0) {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    }
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  const getBranchBadge = (branch) => {
    return branch === 'CSE'
      ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
      : 'bg-purple-500/10 text-purple-400 border-purple-500/30';
  };

  return (
    <div className="overflow-hidden rounded-2xl glass-panel border border-slate-800 shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/90 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              <th className="py-4 px-6 font-bold">Roll Number</th>
              <th className="py-4 px-6 font-bold">Student Name</th>
              <th className="py-4 px-6 font-bold">Branch</th>
              <th className="py-4 px-6 font-bold">CGPA</th>
              <th className="py-4 px-6 font-bold">Parent's Name</th>
              <th className="py-4 px-6 font-bold">Phone Number</th>
              <th className="py-4 px-6 text-right font-bold">DB Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm text-slate-200">
            {students.map((student) => {
              const studentId = student._id || student.rollNumber;
              const isExpanded = !!expandedIds[studentId];
              const isLoading = !!loadingDetails[studentId];
              const detail = fetchedDetails[studentId] || student;

              return (
                <React.Fragment key={studentId}>
                  <tr
                    className={`transition-colors duration-150 ${
                      isExpanded ? 'bg-slate-900/90 border-amber-500/30' : 'hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="py-4 px-6 font-mono font-semibold text-amber-400">
                      {student.rollNumber}
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-100">
                      {student.fullName}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getBranchBadge(student.branch)}`}>
                        {student.branch}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-extrabold border ${getCgpaBadge(student.cgpa)}`}>
                        <Award className="w-3.5 h-3.5" />
                        {student.cgpa.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-medium">
                      {student.parentsName}
                    </td>
                    <td className="py-4 px-6 font-mono text-slate-300">
                      {student.phoneNumber}
                    </td>
                    <td className="py-4 px-6 text-right">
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
                            <span>Hide Details</span>
                          </>
                        ) : (
                          <>
                            <Database className="w-3.5 h-3.5" />
                            <span>Fetch DB Data</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>

                  {/* Inline Expanded Direct DB Data Row */}
                  {isExpanded && (
                    <tr className="bg-slate-950/80 animate-fade-in border-b border-slate-800">
                      <td colSpan={7} className="p-4 sm:p-6">
                        <div className="p-5 rounded-2xl glass-card border border-amber-500/30 bg-slate-900/90 shadow-2xl space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                                <Database className="w-4 h-4" />
                              </span>
                              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                                Live Database Record
                              </span>
                              {detail.fetchedAt && (
                                <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md">
                                  Fetched at {detail.fetchedAt}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3" /> Direct DB Query (Status 200 OK)
                            </span>
                          </div>

                          {isLoading ? (
                            <div className="py-8 text-center text-slate-400 flex flex-col items-center gap-2">
                              <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
                              <p className="text-xs font-semibold">Connecting to DB server & fetching record...</p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <User className="w-3.5 h-3.5 text-amber-400" /> Full Name & Roll
                                </span>
                                <p className="font-bold text-slate-100 text-sm">{detail.fullName}</p>
                                <p className="font-mono text-amber-400 text-xs">Roll: {detail.rollNumber}</p>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <Mail className="w-3.5 h-3.5 text-purple-400" /> Official Email Address
                                </span>
                                <p className="font-mono text-slate-200 text-xs truncate">
                                  {detail.email || `${detail.fullName.toLowerCase().replace(/\s+/g, '.')}@lpu.in`}
                                </p>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Branch & Semester
                                </span>
                                <p className="font-semibold text-slate-200">
                                  {detail.branch} Department • Semester {detail.semester || 4}
                                </p>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <Phone className="w-3.5 h-3.5 text-blue-400" /> Guardian & Phone
                                </span>
                                <p className="font-semibold text-slate-200">{detail.parentsName}</p>
                                <p className="font-mono text-slate-300">{detail.phoneNumber}</p>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <Award className="w-3.5 h-3.5 text-amber-400" /> Cumulative CGPA
                                </span>
                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${getCgpaBadge(detail.cgpa)}`}>
                                  {detail.cgpa?.toFixed(2)} CGPA
                                </span>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                                  <Hash className="w-3.5 h-3.5 text-cyan-400" /> DB Identifier (_id)
                                </span>
                                <p className="font-mono text-[11px] text-slate-300 truncate">
                                  {detail._id || 'N/A'}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
