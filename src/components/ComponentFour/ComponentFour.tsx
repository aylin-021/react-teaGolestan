import Image from "../../assets/images/image3-new.jpg";

const ComponentFour: React.FC = () => {
  return (
    <>
      <div
        dir="rtl"
        lang="fa"
        className="max-w-300 mx-auto  box-border bg-mist-50"
      >
        <br />
        <div className="text-justify max-w-170 mx-auto text-[#858788] font-iran">
          <h2 className="text-red-600 font-bold">رکن اول غذای ایرانی</h2>
          <br />
          <p>
            مرغوب‌ترین برنج دنیا، برنج ایران است و بهترین نوع برنج ایرانی،‌ طارم
            و هاشمی. این برنج‌ها از بهترین شالیزارهای مازندران برداشت شده، پس از
            كنترل كیفیت در آزمایشگاه‌های تخصصی گلستان وارد چرخه بسته‌بندی و در
            وزن‌های مختلف به بازار عرضه می‌شوند. عطر و طعم بی‌نظیر برنج گلستان
            با هیچ برنج دیگری قابل مقایسه نیست. با گلستان،‌ كیفیت زندگی بالاتر
            از همیشه است چرا كه مشتریان گلستان؛‌ لایق بهترین‌ها هستند.
          </p>
          <br />
          <div className="flex gap-2">
            <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300">
              محصولات برنج
            </button>
            <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300">
              آشپزخانه گلستان
            </button>
          </div>
        </div>
        <br />
        <br />
        <br />

        <div
          className="w-full mx-auto bg-mist-50 relative"
        >
          <img
            className="w-full h-100  border-b-20 border-[#E9D69F]"
            src={Image}
            alt=""
          />
          <div className="bg-red-600 w-60 text-white pr-7 pt-2 text-base/8 absolute -bottom-0.5 right-60">
            <h2 className="text-2xl">چای گلستان</h2>
            <p>معرفی محصول</p>
          </div>
        </div>

        <br />
        <hr className="max-w-270 mx-auto" />
      </div>
    </>
  );
};

export default ComponentFour;
