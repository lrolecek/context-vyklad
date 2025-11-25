import './App.css'
import { Rodic } from './components/Rodic'
import { Sourozenec } from './components/Sourozenec'

import { useState } from 'react'
import { SettingsContext } from './context/settings-context'

type SettingsData = {
  currency: string;
  theme: string;
}

function App() {
  const [settings, setSettings] = useState<SettingsData>({
    currency: 'CZK',
    theme: 'light',
  })

  const setCurrency = (newCurrency: string) => {
    setSettings({
      ...settings,
      currency: newCurrency,
    })
  }

  const setTheme = (newTheme: string) => {
    setSettings({
      ...settings,
      theme: newTheme,
    })
  }

  return (
    <>
      <SettingsContext.Provider value={{
        ...settings,
        setCurrency,
        setTheme,
      }}>

        <Rodic />
        <Sourozenec />

      </SettingsContext.Provider>
    </>
  )
}

export default App
