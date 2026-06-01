import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [userData, setuserData] = useState([]);
  const [index, setindex] = useState(1)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=60`
    );

    setuserData(response.data);

   
  };
  useEffect(function(){
    getData()

  },[index])
  let printUserData = <h3 className="text-gray-500 text-3xl font-bold ">Loading..........</h3>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <a href={elem.url} target="_Blank">
          <div className="text-white " key={idx}>
            <div>
              <img
                className="h-40 w-72.5 rounded-2xl font-bold text-xl "
                src={elem.download_url}
              ></img>
            </div>
            <h2 className="font-bold ">{elem.author}</h2>
          </div>
        </a>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen p-5 text-white">
      <h1 className="flex justify-center fixed text-3xl rounded-full bg-white h-10 w-10 text-black ">{index}</h1>
     
      <div className=" flex flex-wrap gap-5 ">
        {printUserData}
      </div>

      <div className="flex justify-center items-center p-4  gap-10">
        <button className="
        bg-amber-300 text-black rounded px-4 py-2 font-semibold"
        onClick={()=>{
          console.log("clicked")
          if(index>1){
            setindex(index-1)
            setuserData([])


          }
          
        }}
        >
          prev
        </button>
        <button className="
        bg-amber-300 text-black rounded px-4 py-2 font-semibold"
        onClick={()=>{
          setindex(index+1)
          setuserData([])
        
        }}
      
        >Next </button>
      </div>
    </div>
  );
};

export default App;
