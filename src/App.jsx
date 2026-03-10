import Contato from './pages/Contato'
import Empresa from './pages/Empresa'
import Home from './pages/Home'
import Produtos from './pages/Produtos'
import Dogs from './pages/Dogs'

import Menu from './components/Menu'
import Footer from './components/Footer'

import './App.css'

import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Empresa' element={<Empresa />} />
          <Route path='/Produtos' element={<Produtos />} />
          <Route path='/Contato' element={<Contato />} />
          <Route path='/Dogs' element={<Dogs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
