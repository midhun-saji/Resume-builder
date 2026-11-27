
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Home from './pages/Home'
import Resumesteps from './pages/Resumesteps'
import Resumeform from './pages/Resumeform'
import Allresumes from './pages/Allresumes'
import Downloads from './pages/Downloads'
import Pnf from './pages/Pnf'
import View from './pages/View'
import Footer from './Components/Footer'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer, toast } from 'react-toastify'

function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/steps' element={<Resumesteps/>} />
        <Route path='/form' element={<Resumeform/>} />
        <Route path='/view/:id' element={<View/>} />
        <Route path='/all-resumes' element={<Allresumes/>} />
        <Route path='/downloads' element={<Downloads/>} />
        {/* redirect to pnf accordinng to in valid url */}
        <Route path='/*' element={<Pnf/>} />
      </Routes>
            <ToastContainer  position="top-right" autoClose={3000} theme="colored" />
      {/* footer */}
      <Footer/>
    </>
  )
}

export default App
