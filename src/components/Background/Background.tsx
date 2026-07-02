import Image from "../../assets/images/background.png";

const Background: React.FC = () => {
  console.log(Image);
  return (
    <>
      <div
        className="max-w-300 mx-auto h-96 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url(${Image})` }}
      ></div>
    </>
  );
};

export default Background;
