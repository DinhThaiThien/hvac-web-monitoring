import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const screenWidth = window.innerWidth;
const ToastConfig = {
  position: screenWidth> 1000 ? 'bottom-right' : 'top-center',
  autoClose: 5000, 
  hideProgressBar: false, 
  closeOnClick: true, 
  pauseOnHover: true, 
  draggable: true, 
  theme: 'light', 
  limit: 5,
};

const formatToast = {
  success : (message,config={}) => toast.success(message, {...ToastConfig,...config}),
  error   : (message,config={}) => toast.error(message, {...ToastConfig,...config}),
  warning : (message,config={}) => toast.warning(message, {...ToastConfig,...config}),
  info    : (message,config={}) => toast.info(message, {...ToastConfig,...config}),
  requestFailed : (message,config={}) => toast.error(message || 'Your request could not be completed. Please check your connection.', {...ToastConfig,...config}),
  requestError : (message,config={}) => toast.error(message || 'A system error occurred. Please try again later.', {...ToastConfig,...config})
};
const customToast = (message, icon, config = {}) => {
  toast(
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {icon} <span>{message}</span>
    </div>,
    { ...config }
  );
};
export {customToast};
export default formatToast;