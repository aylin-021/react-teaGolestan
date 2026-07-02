import Background from "../Background/Background";
import BannerTwo from "../BannerTwo/BannerTwo";
import ComponentEight from "../ComponentEight/ComponentEight";
import ComponentFive from "../ComponentFive/ComponentFive";
import ComponentFour from "../ComponentFour/ComponentFour";
import ComponentNine from "../ComponentNine/ComponentNine";
import ComponentSeven from "../ComponentSeven/ComponentSeven";
import ComponentSix from "../ComponentSix/ComponentSix";
import Content from "../Content/Content";
import Menu from "../Menu/Menu";
import Slider from "../Slider/Slider";

const App: React.FC = () => {
  return (
    <>
      <Menu />

      <main className="pt-20">
        <Slider />
        <Content />
        <BannerTwo/>
        <ComponentFour/>
        <ComponentFive/>
        <ComponentSix/>
        <Background/>
        <ComponentSeven/>
        <ComponentEight/>
        <ComponentNine/>
      </main>
    </>
  );
};

export default App;
