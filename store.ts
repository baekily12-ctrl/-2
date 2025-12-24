
import React, { createContext, useContext, useState } from 'react';
import { AppState } from './types';

interface ContextType extends AppState {
  selectedPhoto: number | null;
  setSelectedPhoto: (val: number | null) => void;
  setPhotos: (photos: string[]) => void;
  setIsForming: (val: boolean) => void;
  setProgress: (val: number) => void;
  setGravity: (val: number) => void;
  setElasticity: (val: number) => void;
  setView: (val: 'UPLOAD' | 'SCENE') => void;
  toggleState: () => void;
}

const AppContext = createContext<ContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [photos, setPhotos] = useState<string[]>([]);
  const [isForming, setIsForming] = useState(false);
  const [progress, setProgress] = useState(0);
  const [gravity, setGravity] = useState(0.8);
  const [elasticity, setElasticity] = useState(0.5);
  const [view, setView] = useState<'UPLOAD' | 'SCENE'>('UPLOAD');
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const toggleState = () => {
    const target = progress > 0.5 ? 0 : 1;
    setIsForming(target === 1);
    // Note: We don't animate here, the HUD or logic will handle progress lerp
  };

  return React.createElement(AppContext.Provider, {
    value: { 
      photos, setPhotos, 
      isForming, setIsForming, 
      progress, setProgress,
      gravity, setGravity,
      elasticity, setElasticity,
      view, setView,
      selectedPhoto, setSelectedPhoto,
      toggleState
    }
  }, children);
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within AppProvider');
  return context;
};
