
import { Route, Routes,Link } from 'react-router-dom'
import Home from './pages/home.jsx'
import Skills from './pages/skills.jsx'
import Projects from './pages/project.jsx'
// import Projects from './pages/projects.jsx'

function App() {
  return (
    <>
   
    {/* <Link to='/Agency' className='text-blue-900'>Home</Link>
    <Link to='/' className='text-blue-900'>Agency</Link> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path='/projects' element={<Projects/>}/>
        
      </Routes>
    </>
  )
}

export default App
