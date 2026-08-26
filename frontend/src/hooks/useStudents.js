import { useState, useEffect, useCallback, useRef } from 'react';
import { studentApi } from '../api/studentApi';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [activeBranch, setActiveBranch] = useState('ALL'); // ALL, CSE, AIML
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // State to track direct DB fetching per student
  const [fetchedDetails, setFetchedDetails] = useState({});
  const [loadingDetails, setLoadingDetails] = useState({});
  const [expandedIds, setExpandedIds] = useState({});

  // Debounce ref for search query execution
  const searchTimeoutRef = useRef(null);

  const loadData = useCallback(async (branch, search, currentPage) => {
    setLoading(true);
    setError(null);
    try {
      let response;

      // If user typed a search term, hit the search endpoint
      if (search && search.trim() !== '') {
        response = await studentApi.searchStudents(search.trim());
        let filtered = response.data || [];
        if (branch !== 'ALL') {
          filtered = filtered.filter((s) => s.branch === branch);
        }
        setStudents(filtered);
        setTotalCount(filtered.length);
        setTotalPages(Math.ceil(filtered.length / limit) || 1);
      } 
      // If filtering specifically by CSE or AIML branch
      else if (branch !== 'ALL') {
        response = await studentApi.getStudentsByBranch(branch, {
          page: currentPage,
          limit,
        });
        setStudents(response.data || []);
        setTotalCount(response.totalStudents || response.count || 0);
        setTotalPages(response.totalPages || 1);
      } 
      // Fetch all students (paginated)
      else {
        response = await studentApi.getAllStudents({
          page: currentPage,
          limit,
        });
        setStudents(response.data || []);
        setTotalCount(response.totalStudents || response.count || 0);
        setTotalPages(response.totalPages || 1);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      setError(err.message || 'Failed to fetch student data');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  // Initial load & updates on branch or page change
  useEffect(() => {
    loadData(activeBranch, searchTerm, page);
  }, [activeBranch, page, loadData]);

  // Handle Search Input with 300ms Debounce
  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setPage(1);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      loadData(activeBranch, term, 1);
    }, 300);
  };

  // Handle Branch Tab Switching (ALL, CSE, AIML)
  const handleBranchChange = (branch) => {
    setActiveBranch(branch);
    setPage(1);
    loadData(branch, searchTerm, 1);
  };

  // Handle Page Change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  // Direct DB Fetching for a specific student ID
  const fetchStudentFromDb = async (studentId) => {
    if (!studentId) return;

    // Set loading state for this specific student
    setLoadingDetails((prev) => ({ ...prev, [studentId]: true }));
    setExpandedIds((prev) => ({ ...prev, [studentId]: true }));

    try {
      const response = await studentApi.getStudentById(studentId);
      if (response.data) {
        setFetchedDetails((prev) => ({
          ...prev,
          [studentId]: {
            ...response.data,
            fetchedAt: new Date().toLocaleTimeString(),
          },
        }));
      }
    } catch (err) {
      console.error(`Error fetching student ${studentId} directly from DB:`, err);
    } finally {
      setLoadingDetails((prev) => ({ ...prev, [studentId]: false }));
    }
  };

  // Toggle student inline details expansion
  const toggleStudentExpand = (studentId) => {
    if (!studentId) return;

    setExpandedIds((prev) => {
      const isCurrentlyExpanded = !!prev[studentId];
      if (!isCurrentlyExpanded && !fetchedDetails[studentId]) {
        // Fetch from DB if not already fetched
        fetchStudentFromDb(studentId);
      }
      return { ...prev, [studentId]: !isCurrentlyExpanded };
    });
  };

  return {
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
    refetch: () => loadData(activeBranch, searchTerm, page),
  };
};

export default useStudents;
