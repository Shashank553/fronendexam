import React, { useEffect, useState } from 'react';
import { getExams } from '../api';

export default function Exams() {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await getExams();
      setExams(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Available Exams</h2>
      <ul>
        {exams.map(exam => (
          <li key={exam.id}>{exam.title}</li>
        ))}
      </ul>
    </div>
  );
}
