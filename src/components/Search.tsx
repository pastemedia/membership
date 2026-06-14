import React, { useState, useEffect, useCallback } from 'react';
import { globalSearch, getAllPlans, Member, SearchFilters } from '../services/searchService';

const Search: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    status: 'all',
    plan: 'all',
    dateFrom: '',
    dateTo: '',
  });
  const [results, setResults] = useState<Member[]>([]);
  const [plans, setPlans] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const fetchPlans = async () => {
    const availablePlans = await getAllPlans();
    setPlans(availablePlans);
  };

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    try {
      const searchResults = await globalSearch(filters);
      setResults(searchResults);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch();
    }, 300);
    return () => clearTimeout(timer);
  }, [handleSearch]);

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <input
          type="text"
          placeholder="Search by name, company, phone, ID or GST..."
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          className="search-input"
        />
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="toggle-advanced"
        >
          {showAdvanced ? 'Hide Filters' : 'Advanced Filters'}
        </button>
      </div>

      {showAdvanced && (
        <div className="advanced-filters">
          <div className="filter-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => updateFilter('status', e.target.value)}
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Plan</label>
            <select
              value={filters.plan}
              onChange={(e) => updateFilter('plan', e.target.value)}
            >
              <option value="all">All Plans</option>
              {plans.map(plan => (
                <option key={plan} value={plan}>{plan}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>From Date</label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => updateFilter('dateFrom', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>To Date</label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => updateFilter('dateTo', e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="results-container">
        {isLoading ? (
          <p>Searching...</p>
        ) : results.length > 0 ? (
          <table className="results-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Company</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Expiry</th>
              </tr>
            </thead>
            <tbody>
              {results.map(member => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.company || '-'}</td>
                  <td>{member.phone || '-'}</td>
                  <td>{member.plan || '-'}</td>
                  <td>
                    <span className={`status-badge ${member.status}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>{member.expiry_date ? new Date(member.expiry_date).toLocaleDateString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-results">No members found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
