import { Routes, Route } from 'react-router-dom';

import Pattern from "../pages/Pattern/Pattern";
import Login from "../pages/Login/Login";
import Monitor from "../pages/Monitor/Monitor";
import Statistics from '../pages/Statistics/Statistics';
import Control from '../pages/Control/Control';
import Info from '../pages/Info/Info';
import Error404 from "../pages/Error404/Error404";

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route element={<Pattern/>} >
            <Route
                path="/monitor"
                element={
                    <Monitor/>
                }
            />
            <Route
                path="/statistics"
                element={
                    <Statistics/>
                }
            />
            <Route
                path="/control"
                element={
                    <Control/>
                }
            />
            <Route
                path="/info"
                element={
                    <Info/>
                }
            />
        </Route>
        <Route path='/*' element={<Error404 />} />
    </Routes>
  )
}

export default AppRoutes