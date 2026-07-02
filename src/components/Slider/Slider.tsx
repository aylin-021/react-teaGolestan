import Image from "../../assets/images/قرمز-300x300.png";

const Slider: React.FC = () => {
  return (
    <div className="max-w-300 h-100 mx-auto bg-linear-to-b from-[#F2F2F2] to-[#DEDEDE] grid place-items-center">
      <div className="grid grid-cols-2 gap-1">
        <div className="max-w-84">
          <img className="max-w-60" src={Image} />
        </div>
        <div className="max-w-84">
          <h2 className="text-rose-700 font-iran text-3xl font-[540] text-end">
            قرعه‌ کشی ویژه جام جهانی
          </h2>
          <br />
          <h3 className="text-end font-iran text-xl font-[540]">
            قرعه‌ کشی مصرف‌ کنندگان گلستان​
          </h3>
          <br />
          <p  dir="rtl" lang="ar" className="text-justify font-iran text-mist-500">
            با خرید محصولات چای و ناتس گلستان، کد روی بسته را به شماره 30007405
            ارسال کنید و در قرعه‌کشی جام جهانی با جایزه پلی‌استیشن شرکت کنید
          </p>
          <br />
          <div className="flex justify-end">
            <button className="bg-white py-2 px-4 text-sm rounded-md border border-gray-400 text-mist-500 hover:bg-orange-600 hover:text-white hover:cursor-pointer transition delay-300">
              اطلاعات بیشتر
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
