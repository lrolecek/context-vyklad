import {createContext, useContext} from 'react';

export type SettingsStructure = {
  currency: string;
  theme: string;
  setCurrency: (currency: string) => void;
  setTheme: (theme: string) => void;
}

export const SettingsContext = createContext<SettingsStructure>(null!)

export const useSettings = () => useContext(SettingsContext)

