import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import About from '../pages/About'
import AdminDashboard from '../pages/AdminDashboard'
import AdminLogin from '../pages/AdminLogin'
import Browse from '../pages/Browse'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Signup from '../pages/Signup'

const Router = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/browse' element={<Browse />} />
            </Route>

            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />


            <Route path='/admin/login' element={<AdminLogin />} />
            <Route path='/admin/dashboard' element={<AdminDashboard />} />



        </Routes>

    )
}

export default Router
