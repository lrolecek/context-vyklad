// import { useContext } from 'react'
// import { SettingsContext } from '../context/settings-context'
import { useSettings } from "../context/settings-context"

export function Potomek() {
  // const {currency} = useContext(SettingsContext)
  const {currency, theme, setTheme} = useSettings()

  return (
    <div style={{border: '5px solid blue', padding: 20}}>
      <h2>Potomek</h2>
      <p>Používáme měnu: {currency}</p>
      <p>Téma: {theme}</p>


      <select onChange={(e) => { setTheme(e.target.value) }}>
        <option value="light">Světloučký téma</option>
        <option value="dark">Temnětemnoucí téma</option>
      </select>
    </div>
  )
}