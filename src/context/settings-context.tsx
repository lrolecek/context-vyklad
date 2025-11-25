import {createContext, useContext} from 'react';

export type SettingsStructure = {
  currency: string;
  theme: string;
}

export const SettingsContext = createContext<SettingsStructure>({
  currency: '',
  theme: '',
})

export const useSettings = () => useContext(SettingsContext)

