import React from 'react';
import { Award, User, Phone, ChevronRight } from 'lucide-react';

const StudentTable = ({ students, onSelectStudent }) => {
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
              <th className="py-4 px-6 text-right font-bold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm text-slate-200">
            {students.map((student) => (
              <tr
                key={student._id || student.rollNumber}
                onClick={() => onSelectStudent(student)}
                className="hover:bg-slate-800/50 transition-colors duration-150 cursor-pointer group"
              >
                <td className="py-4 px-6 font-mono font-semibold text-amber-400 group-hover:underline">
                  {student.rollNumber}
                </td>
                <td className="py-4 px-6 font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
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
                  <span className="inline-flex items-center text-xs font-semibold text-slate-400 group-hover:text-amber-400 transition-colors">
                    Details <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
