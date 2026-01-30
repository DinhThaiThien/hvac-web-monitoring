import tdtuLogo from '../../../assets/logo/logo-tdt.png';
import { NavLink } from 'react-router-dom';

const Header = () => {
    const tabStyleCallBack = ({ isActive }) =>{
        return `
            bg-(--color-quaternary) px-4 py-2 rounded-xl
            ${isActive ? " text-[var(--color-contrast)]" : "text-white"}
        `
    }
    return (
        <div className="w-full h-20 bg-(--color-tertiary)">
            <div className='px-5 md:px-[15%] py-2 gap-4 h-full flex justify-between items-center'>
                <img
                    src={tdtuLogo}
                    alt='tdtu-logo'
                    className='h-full'
                />
                <ul className='flex justify-between gap-1.5 md:gap-2 items-center overflow-auto no-scrollbar'>
                    <NavLink
                        to={'/monitor'}
                        className={tabStyleCallBack}
                    >
                        Monitor
                    </NavLink>
                    <NavLink
                        to={'/statistics'}
                        className={tabStyleCallBack}
                    >
                        Statistics
                    </NavLink>
                    <NavLink
                        to={'/control'}
                        className={tabStyleCallBack}
                    >
                        Control
                    </NavLink>
                    <NavLink
                        to={'/info'}
                        className={tabStyleCallBack}
                    >
                        Info
                    </NavLink>
                </ul>
            </div>
        </div>
    )
}

export default Header