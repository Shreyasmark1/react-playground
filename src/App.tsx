import './App.css'
import { BrowserRouter } from 'react-router-dom'
import RouterEntry from './routes/router-entry'

function App() {

  window.document.documentElement.classList.add('dark')

  return (
    <BrowserRouter>
      <RouterEntry />
    </BrowserRouter>
  )
}

export default App
