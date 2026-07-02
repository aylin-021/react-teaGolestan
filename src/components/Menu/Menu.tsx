import Image from "../../assets/images/logo.png";

const Menu: React.FC = () => {
  return (
    <>
    
    <header className="fixed top-0 right-0 left-0 z-50 max-w-300 mx-auto h-20 bg-zinc-900 flex items-center justify-center">
      <div className="flex items-center gap-10 text-white">
        <nav className="flex gap-7 font-iran">
          <a href="#">EN</a>
          <a href="#" className="border-gray-50 border-l pl-4">تماس با ما</a>
          <a href="#" className="border-gray-50 border-l pl-4">استخدام</a>
          <a href="#" className="border-gray-50 border-l pl-4">قرعه کشی</a>
          <a href="#" className="border-gray-50 border-l pl-4">وبلاگ</a>
          <a href="#" className="border-gray-50 border-l pl-4">محصولات</a>
          <a href="#" className="border-gray-50 border-l pl-4">شرکت گلستان</a>
          <a href="#" className="border-gray-50 border-l pl-4">صفحه اصلی</a>
        </nav>

        <div>
          <a href="#">
            <img src={Image} alt="logo" className="w-25" />
          </a>
        </div>

      </div>
    </header>
    </>
  );
};

export default Menu;
