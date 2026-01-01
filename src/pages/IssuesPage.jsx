import { useEffect, useMemo, useState, useCallback } from 'react';
import { fetchIssues } from '../api/issuesApi';
import { mapPostsToIssues } from '../utils/issueMapper';
import FilterBar from '../components/FilterBar';
import IssueList from '../components/IssueList';
import Loading from '../components/Loading';

export default function IssuesPage() {
  const [apiIssues, setApiIssues] = useState([]);
  const [localIssues, setLocalIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState('');

  // Load API issues
  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchIssues()
      .then(posts => {
        setApiIssues(mapPostsToIssues(posts));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Load local issues from localStorage
  useEffect(() => {
    const loadLocalIssues = () => {
      const stored = localStorage.getItem('localIssues');
      if (stored) {
        try {
          setLocalIssues(JSON.parse(stored));
        } catch (e) {
          console.error('Error parsing local issues:', e);
          setLocalIssues([]);
        }
      } else {
        setLocalIssues([]);
      }
    };
    loadLocalIssues();

    // Listen for custom event when new issue is created
    const handleLocalIssuesUpdate = () => {
      loadLocalIssues();
    };
    
    // Listen for storage changes (cross-tab updates)
    const handleStorageChange = (e) => {
      if (e.key === 'localIssues') {
        loadLocalIssues();
      }
    };

    window.addEventListener('localIssuesUpdated', handleLocalIssuesUpdate);
    window.addEventListener('storage', handleStorageChange);
    
    // Also check when page becomes visible (for same-tab updates)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        loadLocalIssues();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('localIssuesUpdated', handleLocalIssuesUpdate);
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Merge issues: local first, then API
  const allIssues = useMemo(() => {
    return [...localIssues, ...apiIssues];
  }, [localIssues, apiIssues]);

  // Filter and sort issues
  const filteredIssues = useMemo(() => {
    return allIssues
      .filter(issue => {
        const matchesSearch =
          issue.title.toLowerCase().includes(search.toLowerCase()) ||
          issue.description.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = status ? issue.status === status : true;
        const matchesPriority = priority ? issue.priority === priority : true;

        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => {
        if (sort === 'date_desc') return new Date(b.createdAt) - new Date(a.createdAt);
        if (sort === 'date_asc') return new Date(a.createdAt) - new Date(b.createdAt);
        if (sort === 'priority') {
          const order = { High: 3, Medium: 2, Low: 1 };
          return order[b.priority] - order[a.priority];
        }
        return 0;
      });
  }, [allIssues, search, status, priority, sort]);

  // Reset local issues handler
  const handleResetLocalIssues = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all locally created issues?')) {
      localStorage.removeItem('localIssues');
      setLocalIssues([]);
    }
  }, []);

  // Clear filters handler
  const handleClearFilters = useCallback(() => {
    setSearch('');
    setStatus('');
    setPriority('');
    setSort('');
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-semibold">Error loading issues</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Issues Tracker</h1>
          <p className="text-gray-600">Manage and track your issues</p>
        </div>

        <FilterBar
          onSearch={setSearch}
          onStatus={setStatus}
          onPriority={setPriority}
          onSort={setSort}
          onReset={handleResetLocalIssues}
        />

        {filteredIssues.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <div className="text-gray-500 mb-4">
              <svg
                className="mx-auto h-12 w-12 text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-lg font-medium mb-2">No issues found</p>
              <p className="text-sm">
                {search || status || priority
                  ? 'Try adjusting your filters to see more results.'
                  : 'Get started by creating a new issue.'}
              </p>
            </div>
            {(search || status || priority || sort) && (
              <button
                onClick={handleClearFilters}
                className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <IssueList issues={filteredIssues} />
        )}
      </div>
    </div>
  );
}
