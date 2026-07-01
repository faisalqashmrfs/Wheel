import { useEffect, useState } from 'react';

interface NotificationProps {
  message: string;
  onClose: () => void;
}

function Notification({ message, onClose }: NotificationProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 300);
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div dir='rtl'
      className={`
        fixed top-5 
        right-5 sm:right-5 sm:left-auto sm:translate-x-0
        left-1/3 translate-x-[-50%]
        z-50
        transition-all duration-300 ease-in-out transform
        ${show ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}
        bg-red-500 text-white text-[10px] min-[560px]:text-lg font-medium px-6 py-3 rounded-xl shadow-lg
        max-w-[90vw] text-center
      `}
    >
      {message}
    </div>
  );
}

export default Notification;
