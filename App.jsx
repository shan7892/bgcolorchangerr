import { useState } from 'react';
import './index.css'; // Make sure Tailwind is set up!

function App() {
  const [color, setColor] = useState('red'); // Start with red

  return (
    <div
      className="w-screen h-screen duration-200 transition-colors"
      style={{ backgroundColor: color }}
    >
     <div className="fixed inset-x-0 top-4 flex justify-center px-2 ">
        <div className="flex gap-3 rounded-3xl bg-white px-6 py-3 shadow-lg">
          <button onClick={()=>setColor("blue")}
            className="outline-dashed px-4 py-1 rounded-full text-white shadow-sm"
            style={{backgroundColor:"blue"}}>blue
          </button>
          <button onClick={()=>setColor("pink")}
          className='outline-non px-4 py-1 rounded-full text-white shadow-sm'
          style={{backgroundColor:"pink"}}>pink</button>
          <button onClick={()=>setColor("black")}
          className='outline-none px-4 py-1 rounded-full text-white shadow-sm'
          style={{backgroundColor:"black"}}>black</button>
          <button onClick={()=>setColor("yellow")}
          className='outline-none px-4 py-1 rounded-full text-black shadow-sm'
          style={{backgroundColor:"yellow"}}
          >yellow</button>
          <button onClick={()=>setColor("green")}
          className='outline-none px-4 py-1 rounded-full shadow-sm text-white'
          style={{backgroundColor:"green"}}>green</button>
          <button onClick={()=>setColor("lime")}
          className='outline-none px-4 py-1 rounded-full text-black shadow-sm'
          style={{backgroundColor:"lime"}}>lime</button>
        </div>
      </div>
    </div>
  );
}

export default App;
