
import './App.css'
import React, { useEffect, useState, useRef  } from 'react';

function FlagLoader() {
  const [flagUrl, setFlagUrl] = useState(null);
  const [flag, setFlag] = useState('');
  const [displayedChars, setDisplayedChars] = useState([]);
  const [loading, setLoading] = useState(true);
  const indexRef = useRef(0);

  useEffect(() => {
    const urlFromStep2 = 'https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/747261';
    setFlagUrl(urlFromStep2);
  }, []);

  useEffect(() => {
    if (!flagUrl) return;

    fetch(flagUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch flag');
        }
        return response.text();
      })
      .then(data => {
        console.log(data)
        setFlag(data);
      })
      .catch(error => {
        console.error('Error fetching flag:', error);
        setLoading(false);
      });
  }, [flagUrl]);

  useEffect(() => {
    if (!flag) return;
    setLoading(false);

    const typeChar = () => {
      const index = indexRef.current;
      if (index < flag.length) {
        setDisplayedChars(prev => [...prev, flag[index]]);
        indexRef.current += 1;
        setTimeout(typeChar, 500);
      }
    };
    typeChar();
    // Start animation
  }, [flag]);

  // Render loading or list of characters
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <ul>
      {displayedChars.map((char, idx) => (
        <li key={idx}>{char}</li>
      ))}
    </ul>
  );
}

export default FlagLoader;