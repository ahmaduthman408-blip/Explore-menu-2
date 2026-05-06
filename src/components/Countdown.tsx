import React, { useState, useEffect } from 'react';

interface CountdownProps {
  initialMinutes: number;
}

export default function Countdown({ initialMinutes }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(() => {
    return initialMinutes * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  if (timeLeft <= 0) return <span className="text-red-500 font-bold">Offer Expired</span>;

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center space-x-1 text-sm font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">
      <span>Discount ends in:</span>
      <span className="font-mono">
        {hours > 0 ? `${hours}h ` : ''}{minutes.toString().padStart(2, '0')}m {seconds.toString().padStart(2, '0')}s
      </span>
    </div>
  );
}
