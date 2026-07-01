import logo from '../assets/imgs/miniLogo.png'
const Loader = () => {
  return (
    <div className="loader-overlay position-fixed top-0 start-0 w-full h-[100vh] bg-white z-50 flex justify-center items-center">
      <img className="w-16 h-16 my-spinner " src={logo}></img>
    </div>
  );
};

export default Loader;