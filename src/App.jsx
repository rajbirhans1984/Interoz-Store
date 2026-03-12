import { useEffect, useState } from "react"
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Home from "./Components/home/home";


const App = () => {
      let heroData = [
          {text1:"Welcome to",text2:"Interioz Homes"},
          {text1:"Natural Feeling",text2:"Peacefull Environment"},
          {text1:"Luxurious Feel",text2:"Awesome Designs "},
      ]

      const [heroCount,setHeroCount] = useState(0);
      const [playStatus,setPlayStatus] = useState(false);

      useEffect(()=>{
        setInterval(() => {
          setHeroCount((count)=>{ return count===2?0:count+1})
        }, 3000);
      },[])

  return (
    <div>
        <Background playStatus={playStatus} heroCount={heroCount}/>
        <Navbar/>
        <Hero 
          setPlayStatus={setPlayStatus}
          heroData={heroData[heroCount]}
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          playStatus={playStatus}
        />
        <Home/>

    </div>
  )
}

export default App
