import { useState, useEffect } from 'react';
import { getRandomQuote } from '../utils/quotes';

export default function MotivationalQuote() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  return (
    <p
      className="text-center font-poppins text-teal"
      style={{ fontSize: '12px', fontStyle: 'italic', marginTop: '16px', padding: '0 8px' }}
    >
      "{quote}"
    </p>
  );
}
