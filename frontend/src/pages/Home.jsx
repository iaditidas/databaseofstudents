import React from 'react';
import { GraduationCap, Users, Cpu, Brain, Sparkles, FilterX, Database } from 'lucide-react';
import useStudents from '../hooks/useStudents';
import BranchFilter from '../components/BranchFilter';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import StudentCard from '../components/StudentCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';

const Home = () => {
  const {
    students,
    loading,
    error,
    activeBranch,
    searchTerm,
    page,
    totalPages,
    totalCount,
    fetchedDetails,
    loadingDetails,
    expandedIds,
    handleBranchChange,
    handleSearchChange,
    handlePageChange,
    fetchStudentFromDb,
    toggleStudentExpand,
    refetch,
  } = useStudents();

  // Compute summary stats dynamically
  const avgCgpa =
    students.length > 0
      ? (students.reduce((acc, s) => acc + s.cgpa, 0) / students.length).toFixed(2)
      : '0.00';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Header Banner */}
      <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100">
                  Lovely University
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  SIS Portal
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Academic Student Record System • Direct Database Query Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live DB Sync
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Metric Cards Summary */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Students</span>
              <span className="text-2xl font-black text-slate-100">{totalCount || 50}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">CSE Branch</span>
              <span className="text-2xl font-black text-slate-100">25</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">AIML Branch</span>
              <span className="text-2xl font-black text-slate-100">25</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Avg CGPA</span>
              <span className="text-2xl font-black text-amber-400">{avgCgpa}</span>
            </div>
          </div>
        </section>

        {/* Info Banner for Direct DB Fetch */}
        <section className="p-4 rounded-2xl glass-card border border-amber-500/20 bg-amber-500/5 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            <Database className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <span className="font-bold text-amber-300">Direct Database Fetch Enabled:</span> Click the{' '}
            <span className="font-bold text-amber-400 px-1.5 py-0.5 rounded bg-amber-500/20">Fetch DB Data</span> button on any student row/card below to fetch full details directly from the database server and view them inline without pop-ups.
          </div>
        </section>

        {/* Filter & Search Toolbar */}
        <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <BranchFilter
            activeBranch={activeBranch}
            onBranchChange={handleBranchChange}
            totalCount={totalCount}
          />
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />
        </section>

        {/* Main Content Render */}
        {error ? (
          <ErrorBanner message={error} onRetry={refetch} />
        ) : loading ? (
          <Loader count={8} />
        ) : students.length === 0 ? (
          <div className="p-12 text-center glass-panel rounded-3xl border border-slate-800 space-y-4 my-8">
            <div className="w-14 h-14 mx-auto p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center">
              <FilterX className="w-8 h-8 text-amber-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-200">No Student Records Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              We couldn't find any students matching "{searchTerm}" under the selected branch. Try resetting your search or selecting "All Branches".
            </p>
            <button
              onClick={() => {
                handleBranchChange('ALL');
                handleSearchChange('');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-md shadow-amber-500/20"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Desktop Table */}
            <div className="hidden md:block">
              <StudentTable
                students={students}
                fetchedDetails={fetchedDetails}
                loadingDetails={loadingDetails}
                expandedIds={expandedIds}
                onFetchDbData={toggleStudentExpand}
                onToggleExpand={toggleStudentExpand}
              />
            </div>

            {/* Mobile Card Grid */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {students.map((student) => {
                const sId = student._id || student.rollNumber;
                return (
                  <StudentCard
                    key={sId}
                    student={student}
                    fetchedDetail={fetchedDetails[sId]}
                    isLoading={loadingDetails[sId]}
                    isExpanded={expandedIds[sId]}
                    onFetchDbData={toggleStudentExpand}
                  />
                );
              })}
            </div>

            {/* Pagination Controls */}
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              totalStudents={totalCount}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
