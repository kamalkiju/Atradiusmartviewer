import { useState, useEffect } from 'react';
import svgPaths from '../imports/svg-6xoult200h';
import imgLoader from 'figma:asset/a796e0703d25e2a6fe22702f39ce91eb3daf1f77.png';

interface LoadingScreenProps {
  companyName: string;
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ companyName, onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const duration = 5000; // 5 seconds total
    const interval = 50; // Update every 50ms
    const steps = duration / interval;
    const progressStep = 100 / steps;

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += progressStep;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(timer);
        
        // Wait a bit before completing
        setTimeout(() => {
          onLoadingComplete();
        }, 500);
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl p-12 shadow-sm flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-8 w-full max-w-md">
            {/* Loader Animation */}
            <div className="relative size-[177px]">
              <img 
                alt="Loading" 
                className="block max-w-none size-full animate-spin" 
                height="177" 
                src={imgLoader} 
                width="177"
                style={{ animationDuration: '2s' }}
              />
            </div>

            {/* Text Content */}
            <div className="text-center space-y-4">
              <h2 className="text-gray-900" style={{ fontSize: '24px', fontWeight: '800' }}>
                Domain Aware Ontology Mapping Accelerator is running
              </h2>
              <p className="text-[#686d77]" style={{ fontSize: '18px', fontWeight: '600' }}>
                This may take upto 5 minutes. Please wait...
              </p>
            </div>

            {/* Progress Section */}
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[#353535]" style={{ fontSize: '15px', fontWeight: '700' }}>
                  Processing Progress
                </p>
                <p className="text-[#353535]" style={{ fontSize: '18px', fontWeight: '500' }}>
                  {progress}%
                </p>
              </div>
              
              <div className="h-[6px] bg-zinc-100 rounded-[8px] overflow-hidden">
                <div 
                  className="h-full bg-[#1870d7] rounded-[4px] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Company Name */}
            <div className="text-center mt-4">
              <p className="text-gray-600" style={{ fontSize: '14px' }}>Loading data for</p>
              <p className="text-gray-900 mt-1" style={{ fontSize: '18px', fontWeight: '700' }}>{companyName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
