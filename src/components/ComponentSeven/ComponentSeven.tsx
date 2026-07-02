import Image1 from "../../assets/images/box-7-1.jpg";
import Image2 from "../../assets/images/box-7-2jpg.jpg";
import Image3 from "../../assets/images/box-7-3jpg.jpg";

const ComponentSeven: React.FC = () => {
  return (
    <>
      <div
        dir="rtl"
        lang="fa"
        className="max-w-300 mx-auto  box-border bg-mist-50"
      >
        <br />
        <br />
        <div className="text-justify max-w-170 mx-auto text-[#858788] font-iran">
          <h2 className="text-red-600 font-bold">مجله گلستان</h2>
          <br />
          <br />
        </div>
        <div className="bg-[#CDE4B0] h-150 pb-0">
          <div className="text-justify max-w-170 mx-auto h-full text-[#858788] font-iran flex justify-center items-center gap-4">
            <div className="w-80 bg-white h-110 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
              <img src={Image1} alt="" />
              <h3 className="text-red-500 m-5">ماکارونی با سبزیجات</h3>
              <p className="font-[11] text-sm m-5 mt-0">
                ابتدا ماکارانی‌ها را در ظرفی‌ به‌ همراه‌ آب‌، روغن‌ مایع‌ و نمک‌
                می‌ریزیم‌ تا کمی‌ بپزد. در این‌ حین‌ پیازها را خرد کرده‌ و روی‌
                روغن‌ تفت‌ می‌دهیم‌ تا طلایی‌ شود…
              </p>
              <a href="#">
                <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-0">
                  ادامه مطلب
                </button>
              </a>
            </div>
            <div className="w-80 bg-white h-110 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
              <img src={Image2} alt="" />
              <h3 className="text-red-500 m-5">سوپ مکزیکی</h3>
              <p className="font-[11] text-sm m-5 mt-0">
                گوشت بوقلمون را در یک ماهیتابه بزرگ ریخته، آب روی آن بریزید تا
                روی آن را بپوشاند و به مدت نیم ساعت آن را بپزید. گوشت را از مایع
                آن بیرون آورده…
              </p>
              <a href="#">
                <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-0">
                  ادامه مطلب
                </button>
              </a>
            </div>
            <div className="w-80 bg-white h-110 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
              <img src={Image3} alt="" />
              <h3 className="text-red-500 m-5">چیلاکیله</h3>
              <p className="font-[11] text-sm m-5 mt-0">
                احتمالا نام چیلا کیله را نشنیده باشید ولی اگر یکبار این غذای
                فوق‌العاده خوشمزه را تهیه کنید و نوش جان کنید جزئی جدانشدنی از
                فهرست
              </p>
              <a href="#">
                <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-0">
                  ادامه مطلب
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComponentSeven;
