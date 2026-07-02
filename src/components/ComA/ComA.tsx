import Image from "../../assets/images/WCup_Banner-1-800x296.jpg";

const ComA: React.FC = () => {
  return (
    <>
      <hr />
      <div
        dir="rtl"
        lang="fa"
        className="text-justify max-w-170 mx-auto text-[#858788] font-iran"
      >
        <br />
        <br />
        <img src={Image} alt="" />
        <br />
        <h2 className="text-red-600 font-bold">مسابقه پیش‌بینی جام جهانی</h2>
        <br />
        <p className="font-[350]">
          جام جهانی ۲۰۲۶ فرصتی است تا در کنار هیجان بزرگ‌ترین رویداد فوتبال
          جهان، شانس خود را امتحان کنید. شما می‌توانید پیش‌بینی‌هایتان را ثبت
          کنید و در هر مرحله از بازی‌های جام جهانی، برنده جوایز ارزشمند شوید.
          برای ثبت نتیجه اولین بازی تیم ایران در جام جهانی فقط تا سوت شروع بازی
          در روز سه شنبه 26 خرداد، ساعت 4:30 بامداد فرصت باقی است.
        </p>
        <br />
        <div className="flex">
          <button className="bg-white py-2 px-4 text-sm rounded-md text-mist-500 hover:bg-orange-600 border border-gray-400 hover:text-white hover:cursor-pointer transition delay-300">
            اطلاعات بیشتر
          </button>
        </div>
        <br />
        <hr />
      </div>
    </>
  );
};

export default ComA;
