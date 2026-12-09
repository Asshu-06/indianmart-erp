// Re-export toast from react-hot-toast with IndianMart styling
import toast, { Toaster } from 'react-hot-toast';

export const showToast = {
  success: (msg: string) => toast.success(msg, {
    style: { fontFamily: "'Poppins', sans-serif", fontSize: 13.5, background: '#fff', color: '#302A24', border: '1px solid #E9DCC3' },
    iconTheme: { primary: '#78845A', secondary: '#fff' },
  }),
  error: (msg: string) => toast.error(msg, {
    style: { fontFamily: "'Poppins', sans-serif", fontSize: 13.5, background: '#fff', color: '#302A24', border: '1px solid #fca5a5' },
    iconTheme: { primary: '#dc2626', secondary: '#fff' },
  }),
  info: (msg: string) => toast(msg, {
    icon: '📢',
    style: { fontFamily: "'Poppins', sans-serif", fontSize: 13.5, background: '#fff', color: '#302A24', border: '1px solid #E9DCC3' },
  }),
};

export { Toaster };
export default toast;
