import ComA from "../ComA/ComA";
import ComB from "../ComB/ComB";
import ComC from "../ComC/ComC";
import ComD from "../ComD/ComD";

const Content: React.FC = () => {
    return ( <div className="max-w-300 mx-auto p-10 box-border bg-mist-50">
        <ComA/>
        <ComB/>
        <ComC/>
        <ComD/>
    </div> );
}
 
export default Content;