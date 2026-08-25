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

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);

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

  // Open Modal and Fetch Detailed Record
  const openStudentModal = async (studentOrId) => {
    setIsModalOpen(true);
    if (typeof studentOrId === 'object' && studentOrId !== null) {
      setSelectedStudent(studentOrId);
    }
    
    setModalLoading(true);
    try {
      const idToFetch = typeof studentOrId === 'object' ? studentOrId._id || studentOrId.rollNumber : studentOrId;
      const response = await studentApi.getStudentById(idToFetch);
      if (response.data) {
        setSelectedStudent(response.data);
      }
    } catch (err) {
      console.error('Error fetching student details:', err);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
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
    selectedStudent,
    isModalOpen,
    modalLoading,
    handleBranchChange,
    handleSearchChange,
    handlePageChange,
    openStudentModal,
    closeModal,
    refetch: () => loadData(activeBranch, searchTerm, page),
  };
};

export default useStudents;
