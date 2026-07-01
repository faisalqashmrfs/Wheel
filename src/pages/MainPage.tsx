import Navbar from '../components/Navbar'
import Wheel from '../components/Wheel'
import useMatchScreenSize from '../services/screenResize';
import poweredBy from "../assets/imgs/DevelopedBy.svg"
function MainPage() {
  const mobileView = useMatchScreenSize(992);
  return (
    <div data-aos="zoom-in" className='relative h-[100vh] min-[2000px]:max-w-[1920px] min-[2000px]:mx-auto'>
      <Navbar/>
      <Wheel/>
      {!mobileView &&
                <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 w-fit'>
                    <img src={poweredBy} alt="focalx" />
                </div>
            }
    </div>
  )
}

export default MainPage
