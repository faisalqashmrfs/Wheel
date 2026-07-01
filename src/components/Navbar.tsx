import xacademy from '../assets/imgs/xacademy.png'
import focalx from '../assets/imgs/focalx.png'

function Navbar() {
  
  return (
    <nav className='flex justify-center lg:justify-between px-[8.33%] pt-[3.5dvh] md:pt-[5.8dvh] max-[560px]:bg-gray-08 max-[560px]:shadow-custom max-[560px]:py-[16px] '>
        <a href="https://xacademy-recording-platform.focal-x.com/" target='_blank'><img src={xacademy} alt="xacademy logo" className='w-[99px] h-[18px] min-[560px]:w-[182px]  min-[560px]:h-[35px]' /></a>
        <a href="https://focal-x.com/" target='_blank' className='hidden lg:block'><img src={focalx} alt="focalx logo" className='w-[73px] h-[18px] min-[560px]:w-[135px]  min-[560px]:h-[35px]'/></a>
    </nav>
  )
}

export default Navbar
