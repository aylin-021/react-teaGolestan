import Image from "../../assets/images/image2-new-1.jpg";

const BannerTwo: React.FC = () => {
  return (
    <>
      <div
        dir="rtl"
        lang="fa"
        className="max-w-300 mx-auto  box-border bg-mist-50 relative"
      >
        <img
          className="w-full h-100  border-b-20 border-[#E9D69F]"
          src={Image}
          alt=""
        />
        <div className="bg-red-600 w-60 text-white pr-7 pt-2 text-base/8 absolute bottom-6 right-60">
          <h2 className="text-2xl">برنج گلستان</h2>
          <p>معرفی محصول</p>
        </div>
        <br />
        <hr className="max-w-270 mx-auto"/>
      </div>
      {/* <div className="bg-mist-50 p-5 max-w-300 mx-auto  box-border mb-0"></div> */}
    </>
  );
};

export default BannerTwo;
