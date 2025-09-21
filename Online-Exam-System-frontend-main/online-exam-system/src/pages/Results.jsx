import React, { useEffect, useState } from 'react';
import { getResults } from './api';

const Results = ({ userId }) => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await getResults(userId);
        setResults(response.data);
      } catch (error) {
        console.error("Failed to fetch results:", error);
      }
    };

    fetchResults();
  }, [userId]);

  return (
    <div>
      <h2>Results</h2>
      {results.map((r, index) => (
        <div key={index}>
          <p>Exam: {r.examName}, Score: {r.score}</p>
        </div>
      ))}
    </div>
  );
};

export default Results;
