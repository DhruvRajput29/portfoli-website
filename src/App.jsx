import "./assets/index.css"
import HomePage from './pages/HomePage'
import { Routes ,Route } from 'react-router-dom'
import ProjectPage from './pages/ProjectPage'
import UpcomingPage from './pages/UpcomingPage'
import AdminPage from './pages/AdminPage'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/projects' element={<ProjectPage/>} />
        <Route path='/upcomingprojects' element={<UpcomingPage/>} />
        <Route path='/admin' element={<AdminPage/>} />
      </Routes>
    </>
  )
}

export default App
