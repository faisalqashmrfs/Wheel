import { useState, useEffect } from 'react';
import Form from '../components/Form';
import Navbar from '../components/Navbar';
import poweredBy from "../assets/imgs/DevelopedBy.svg";
import useMatchScreenSize from '../services/screenResize';

function FormPage() {
  const mobileView = useMatchScreenSize(992);
  const [hideFooter, setHideFooter] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setHideFooter(window.innerHeight < 400);
    };

    handleResize(); 
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div data-aos="zoom-in" className='relative min-[2000px]:max-w-[1920px] min-[2000px]:mx-auto max-[560px]:min-h-[670px] h-[100vh]'>
      <Navbar />
      <Form />
      {!mobileView && !hideFooter && (
        <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 w-fit'>
          <img src={poweredBy} alt="focalx" />
        </div>
      )}
    </div>
  );
}

export default FormPage;
