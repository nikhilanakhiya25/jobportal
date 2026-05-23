import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

export const JobSearchContext = createContext();

export const JobSearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (query) => {
    setSearchQuery(query);
    navigate(`/jobs?search=${encodeURIComponent(query)}`);
  };

  return (
    <JobSearchContext.Provider value={{ searchQuery, setSearchQuery, handleSearch }}>
      {children}
    </JobSearchContext.Provider>
  );
};
