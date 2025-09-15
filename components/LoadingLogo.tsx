'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const LoadingLogo = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); // Show for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="animate-ping duration-500">
        <Image
          src="/logos/parna-logo.png"
          alt="Parna Logo"
          width={200}
          height={200}
          priority
        />
      </div>
    </div>
  );
};

export default LoadingLogo;