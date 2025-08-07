import { useEffect, useState } from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      {/* Animated background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background/95" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main loader content */}
      <div className="relative z-10 text-center">
        {/* Animated logo/icon */}
        <div className="mb-8">
          <div className="relative">
            {/* Outer ring */}
            <div className="w-20 h-20 border-4 border-primary/20 rounded-full animate-spin mx-auto">
              <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin" 
                   style={{ animationDuration: '1s' }} />
            </div>
            
            {/* Inner glow */}
            <div className="absolute inset-0 w-20 h-20 mx-auto">
              <div className="w-full h-full bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 animate-pulse" />
            </div>
            
            {/* Center dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-primary rounded-full animate-ping" />
            </div>
          </div>
        </div>

        {/* Loading text */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold gradient-text">
            Loading Experience
          </h2>
          <div className="flex items-center justify-center space-x-1">
            <span className="text-muted-foreground">Preparing</span>
            <div className="flex space-x-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-8 w-64 h-1 bg-muted rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse progress-fill" />
        </div>
      </div>
    </div>
  );
};

// Hook to manage loader visibility - simplified to ensure it works
export const useLoader = () => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    console.log('Loader hook initialized');
    const timer = setTimeout(() => {
      console.log('Setting showLoader to false');
      setShowLoader(false);
    }, 2000); // Show loader for 2 seconds

    return () => {
      console.log('Cleaning up loader timer');
      clearTimeout(timer);
    };
  }, []);

  console.log('showLoader:', showLoader);
  return showLoader;
};

export default Loader;