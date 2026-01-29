import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Header from '../../components/layout/Header/Header';

function Pattern() {
  return (
    <div className=''>
        <Header/>
        <main className='p-2.5 h-[calc(100vh-80px)] overflow-y-auto bg-(--fill-secondary)'>
            <Outlet/>
        </main>
        <ToastContainer/>
    </div>
  )
}

export default Pattern