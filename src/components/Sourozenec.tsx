// import { useContext } from 'react'
// import { SettingsContext } from '../context/settings-context'
import { useSettings } from "../context/settings-context"

export function Sourozenec() {
  // const {currency} = useContext(SettingsContext)
  const {currency} = useSettings()

  return (
    <div style={{border: '5px solid orange', padding: 20}}>
      <h2>Sourozenec</h2>
      <p>Nastavená měna: {currency}</p>
    </div>
  )
}