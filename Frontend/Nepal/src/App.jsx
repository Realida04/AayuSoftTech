
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'

function App() {
  

  return (
    <div className="app-container">
      <BrowserRouter>
        <NavBar/>
        <Home/>
        <Footer/>
      </BrowserRouter>
    
    </div>
  )
}

export default App
