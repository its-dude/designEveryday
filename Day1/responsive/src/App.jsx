import { Hamberger } from "./icons/hamberger";

function App() {

  return <div className="w-screen min-h-screen bg-gray-200 p-6 ">
    <div className="max-w-7xl mx-auto flex flex-col items-center">
      <div className=" max-w-5xl flex justify-between items-center bg-gray-50 w-full h-max rounded-full  p-1 shadow-xl">
        <div className="font-black text-xl p-2">Loco</div>
        <div className=" hidden sm:flex gap-6 ">
          <div className="hover:font-semibold">Start Here</div>
          <div className="hover:font-semibold">Benefits</div>
          <div className="hover:font-semibold">Process</div>
          <div className="hover:font-semibold">Compare</div>
          <div className="hover:font-semibold">Pricing</div>
          <div className="hover:font-semibold">FAQS</div>
        </div>
        <button className="hidden sm:flex px-2 py-4 rounded-full  bg-black text-white min-w-max">View Plans</button>
        <div className=" sm:hidden">
          <Hamberger />
        </div>
      </div>
    </div>
  </div>

}
export default App;

