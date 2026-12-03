import { useState } from 'react'

export default function useSaved(key, initialValue) {
    const [value, setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initialValue } catch { return initialValue } })
    function update(next) { localStorage.setItem(key, JSON.stringify(next)); setValue(next) }
    return [value, update]
}
