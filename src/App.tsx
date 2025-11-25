import './App.css'
import { Rodic } from './components/Rodic'
import { Sourozenec } from './components/Sourozenec'

import { useState } from 'react'
import { SettingsContext } from './context/settings-context'
import type { SettingsStructure } from './context/settings-context'

function App() {
  const [settings, setSettings] = useState<SettingsStructure>({
      currency: 'CZK',
      theme: 'light',
    })


  return (
    <>
      <select onChange={(e) => {
        setSettings({
          ...settings,
          currency: e.target.value,
        })
      }}>
        <option value="CZK">Kč</option>
        <option value="USD">Dollar</option>
        <option value="EUR">Euro</option>
      </select>

      <select onChange={(e) => {
        setSettings({
          ...settings,
          theme: e.target.value,
        })
      }}>
        <option value="light">Světloučký téma</option>
        <option value="dark">Temnětemnoucí téma</option>
      </select>

      <SettingsContext.Provider value={settings}>

        <Rodic />
        <Sourozenec />

      </SettingsContext.Provider>
    </>
  )
}

export default App
