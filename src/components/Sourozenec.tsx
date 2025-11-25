// import { useContext } from 'react'
// import { SettingsContext } from '../context/settings-context'
import { useSettings } from "../context/settings-context"

export function Sourozenec() {
  // const {currency} = useContext(SettingsContext)
  const {currency, theme, setCurrency} = useSettings()

  return (
    <div style={{border: '5px solid orange', padding: 20}}>
      <h2>Sourozenec</h2>
      <p>Nastavená měna: {currency}</p>
      <p>Téma: {theme}</p>

      <select onChange={(e) => {setCurrency(e.target.value)}}>
        <option value="CZK">Kč</option>
        <option value="USD">Dollar</option>
        <option value="EUR">Euro</option>
      </select>

    </div>
  )
}