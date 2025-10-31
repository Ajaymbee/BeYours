
import './App.css'
import AdminLogin from './components/Admin/AdminLogin'
import {BrowserRouter as Router ,Routes,Route} from 'react-router-dom'
import UserRegister from './components/User/UserRegister'
import UserLogin from './components/User/UserLogin'
import Dashboard from './components/Admin/Dashboard'
import Categories from './components/Admin/Categories'
import MainContent from './components/Admin/MainContent'
import EditCategory from './components/Admin/EditCategory'
function App() {

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/register" element={<UserRegister />}></Route>
          <Route path="/userlogin" element={<UserLogin/>}></Route>

          <Route path="/adminDashboard" element={<Dashboard />}>
              <Route index element={<MainContent  />}/>
              <Route path="categories" element={<Categories />}></Route>
              <Route path="edit/:id" element={ <EditCategory/>}></Route>
          </Route>
          
          </Routes>
      </Router>
      
   </div>
  )
}

export default App
