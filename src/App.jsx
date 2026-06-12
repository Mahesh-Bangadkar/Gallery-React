import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Componets/Card";
const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  const response = async () => {
    const newData = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=28`,
    );
    setData(newData.data);
  };

  useEffect(() => {
    response();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">
      Loading...
    </h3>
  );

  if (data.length > 0) {
    printUserData = data.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }
  return (
    <div className="bg-gray-900 overflow-auto h-screen p-4 text-white scrollbar-none">
      <h1 className="text-2xl sm:text-3xl text-white font-semibold font-sans  text-center p-2">
        Gallery APP
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:p-10 gap-2 p-2">{printUserData}</div>

      {data.length > 0 ? (
        <div className="flex justify-center items-center gap-4 sm:gap-10 mt-5 flex-wrap'">
          <button
            style={{ opacity: index == 1 ? 0.6 : 1 }}
            className="bg-amber-400 text-xs sm:text-sm px-3 rounded sm:px-4 py-2 cursor-pointer active:scale-95"
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1);
                setUserData([]);
              }
            }}
          >
            Prev
          </button>
          <h1 className="text-xl text-white border px-10 rounded">
            Page: {index}
          </h1>
          <button
            className="bg-amber-400 text-xs rounded sm:text-sm px-3 sm:px-4 py-2 cursor-pointer active:scale-95"
            onClick={() => {
              setIndex(index + 1);
              setUserData([]);
            }}
          >
            Next
          </button>
        </div>
      ) : (
        ""
      )}

      <footer className="mt-10 border-t border-gray-700 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 py-6">
  <div className="max-w-7xl mx-auto px-4 text-center">
    
    <h2 className="text-lg font-bold text-amber-400">
      Mahesh18.ai
    </h2>

    <p className="text-gray-400 text-sm mt-2">
      Created by <span className="text-white font-semibold">Mahesh18.ai</span>
    </p>

    <p className="text-gray-500 text-xs mt-1">
      This project is created for learning purposes and to practice React, Tailwind CSS, and API integration.
    </p>

    <div className="w-24 h-[2px] bg-amber-400 mx-auto mt-4 rounded-full"></div>

    <p className="text-gray-600 text-xs mt-4">
      © {new Date().getFullYear()} Mahesh18.ai. All rights reserved.
    </p>

  </div>
</footer>
    </div>
    
  );
};

export default App;
