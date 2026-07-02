import Image from "../../assets/images/Hospital.jpg";

const ComponentNine: React.FC = () => {
  return (
    <>
      <div dir="rtl" lang="fa" className="max-w-300 mx-auto  box-border">
        <div className="relative">
          <div className="bg-[#105153] h-120 flex flex-col items-center justify-center">
            <h3 className="text-center text-[#D5ECD8]">
              مسئوليت‌های اجتماعی شركت گلستان
            </h3>
            <hr className="w-full border-[#D5ECD8] mt-4" />
            <h3 className="text-[#009DA2] text-2xl my-2">
              Golestan{" "}
              <span className="text-[#00D8DF] font-light">
                {" "}
                Social Responsibility
              </span>
            </h3>
            <p className="text-[#BCBEC0] mb-2">Mahdi Hospital</p>
            <img className="w-74 absolute top-80" src={Image} alt="" />
          </div>

          <div className="bg-[#E9D69F] h-5"></div>
        </div>

        <div className=" bg-mist-50 h-120">
          <br />
          <hr />
          <div className="text-justify max-w-170 mx-auto font-iran mt-20">
            <h3 className="text-red-500 font-bold">
              مسئوليت‌های اجتماعی گلستان
            </h3>
            <p className="mt-5 text-[#818588]">
              كسب‌وكارها اجزای قدرتمند جامعه به شمار می‌آیند و موفق‌ترین،
              قابل‌احترام‌ترین و مطلوب‌ترین كسب‌وكارها آنهایی هستند كه كاری
              فراتر از درآمدزایی ایجاد كنند؛‌ آنهایی كه آمده‌اند تا از تجربه و
              امکاناتشان برای حل مشكلات جامعه و محیط زندگی خود استفاده كنند.
              <span className="text-red-500"> گلستان</span> در فعالیت‌های‌ اجتماعی خود،‌ گسترده وسیعی از
              فعالیت‌های عام‌المنفعه را در دستوركار خود قرار داده است.
            </p>
            <a href="#">
              <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-10 mr-0">
                اطلاعات بیشتر
              </button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComponentNine;
