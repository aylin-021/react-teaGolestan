const ComponentEight: React.FC = () => {
  const videoId = "cQ0yF";
  const videoIdTwo = "u551866";
  const videoIdThree = "x4047ld";

  return (
    <>
      <div
        dir="rtl"
        lang="fa"
        className="max-w-300 mx-auto  box-border bg-mist-50"
      >
        <br />
        <br />

        <div className="text-justify max-w-170 mx-auto h-full text-[#858788] font-iran flex justify-center items-center gap-4">
          <div className="w-80 bg-white h-100 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
            <iframe
              className="w-full aspect-video"
              src={`https://www.aparat.com/video/video/embed/videohash/${videoId}/vt/frame`}
              title="Aparat Video"
              allowFullScreen
            />
            <h3 className="text-red-500 m-5">سالاد نودل</h3>
            <p className="font-[11] text-sm m-5 mt-0">
              ابتدا ماکارانی‌ها را در ظرفی‌ به‌ همراه‌ آب‌، روغن‌ مایع‌ و نمک‌
              می‌ریزیم‌ تا کمی‌ بپزد. در این‌ حین‌ پیازها را خرد کرده‌ و روی‌
              روغن‌ تفت‌ می‌دهیم‌ تا طلایی‌ شود…
            </p>
            <a href="#">
              <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-4">
                ادامه مطلب
              </button>
            </a>
          </div>
          <div className="w-80 bg-white h-100 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
            <iframe
              className="w-full aspect-video"
              src={`https://www.aparat.com/video/video/embed/videohash/${videoIdTwo}/vt/frame`}
              title="Aparat Video"
              allowFullScreen
            />
            <h3 className="text-red-500 m-5">اینستاگرام هاتی نودل</h3>
            <p className="font-[11] text-sm m-5 mt-0">
              نودل‌های هاتی كارا را می‌توان جایگزین سالمی برای غذاهای فست‌فودی
              دانست. طعم عالی،‌ ارزش غذایی بالا و قیمت مناسب از این محصول غذای
              سالم و كاملی ساخته است.
            </p>
            <a href="#">
              <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-0">
                ادامه مطلب
              </button>
            </a>
          </div>
          <div className="w-80 bg-white h-100 shadow-[0_8px_22px_rgba(0,0,0,0.1)]">
            <iframe
              className="w-full aspect-video"
              src={`https://www.aparat.com/video/video/embed/videohash/${videoIdThree}/vt/frame`}
              title="Aparat Video"
              allowFullScreen
            />
            <h3 className="text-red-500 m-5">برنج گلستان</h3>
            <p className="font-[11] text-sm m-5 mt-0">
              عطر و طعم بی‌نظیر برنج گلستان با هیچ برنج دیگری قابل مقایسه نیست.
              با گلستان،‌ كیفیت زندگی بالاتر از همیشه است. چرا كه مشتریان
              گلستان؛‌ لایق بهترین ها هستند.
            </p>
            <a href="#">
              <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300 m-5 mt-0">
                ادامه مطلب
              </button>
            </a>
          </div>
        </div>
        <br />
        <br />
      </div>
    </>
  );
};

export default ComponentEight;
