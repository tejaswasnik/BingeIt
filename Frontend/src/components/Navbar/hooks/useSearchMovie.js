import React from "react";
import { useState, useEffect } from "react";
import { searchAll } from "../../../api/movieApi";

const useSearchMovie = (searchQuery) => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchQuery) {
        setLoading(true);
        try {
          const results = await searchAll(searchQuery, 1);
          setSearchResults(results);
        } catch (error) {
          console.error("Error fetching search results:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchSearchResults();
  }, [searchQuery]);

  return { searchResults, loading };
};

export default useSearchMovie;
