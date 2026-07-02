import Image from "../../assets/images/image4-new.jpg";

const ComponentFive: React.FC = () => {
  return (
    <>
      <div
        dir="rtl"
        lang="fa"
        className="max-w-300 mx-auto  box-border bg-mist-50"
      >
        <br />
        <div className="text-justify max-w-170 mx-auto text-[#858788] font-iran">
          <h2 className="text-red-600 font-bold">سابقه‌ای به قدمت یک عمر</h2>
          <br />
          <p>
            چای تنها یك نوشیدنی گرم نیست.‌ یک گفتمان است؛‌ گرمابخش وجود و
            بهانه‌ای برای آغاز یك معاشرت دل‌چسب. بی‌دلیل نیست كه نام «محبوب‌ترین
            نوشیدنی دنیا» را با خود یدک می‌كشد. نوشیدنش خستگی‌ها را فراری داده،‌
            حس خوب آرامش را به همراه دارد.
          </p>
          <br />
          <br />
          <p>
            برای مردمان ایران زمین نام{" "}
            <span className="text-red-500">گلستان</span> با چای پیوند خورده
            است؛‌ قدیمی‌ترین محصول مجموعه گلستان،‌ با مدرن‌ترین و بهداشتی‌ترین
            دستگاه‌های روز دنیا تهیه و بسته‌بندی می‌شود. چیزی كه باعث شده
            مشتریانش یك عمر به نام گلستان اعتماد كنند، كیفیت، ‌عطر و طعم به
            یادماندنی آن است.
          </p>
          <br />
          <div className="flex">
            <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300">
              محصولات چای
            </button>
          </div>
          <br />
          <br />
        </div>

        <div className="w-full mx-auto bg-mist-50 relative">
          <img
            className="w-full h-100  border-b-20 border-[#E9D69F]"
            src={Image}
            alt=""
          />
          <div className="bg-red-600 w-60 text-white pr-7 pt-2 text-base/8 absolute -bottom-0.5 right-60">
            <h2 className="text-2xl">پسته گلستان</h2>
            <p>معرفی محصول</p>
          </div>
        </div>
        <br />
        <hr className="max-w-270 mx-auto" />
      </div>
    </>
  );
};

export default ComponentFive;
