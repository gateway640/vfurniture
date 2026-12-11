import React, { createContext, useContext, useState } from 'react';

export type ViewMode = 'business' | 'home';

interface ModeContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: 'home',
  setMode: () => {},
});

export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ViewMode>('home');
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
};

export const useViewMode = () => useContext(ModeContext);
