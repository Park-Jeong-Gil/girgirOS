import { useEffect } from "react";
import { useRecoilState } from "recoil";

import "98.css";
import startUpSound from '../assets/sounds/startup.mp3'
import { soundState, wallpaperState } from "../store/useSystemStatus";
import { getWallpaperBackground } from "../constants/wallpapers";

import Start from "../components/Start";
import Background from "../components/Background";
import BlueScreen from "../components/BlueScreen";
import ScreenSaver from "../components/ScreenSaver";

function DeskTop() {
  const [soundActive] = useRecoilState(soundState)
  const [wallpaper] = useRecoilState(wallpaperState)
  
  useEffect(() => {
    const $DeskTopScreen = document.querySelector('.DeskTopScreen');
    const startUpAudio = new Audio(startUpSound);
    
    const timer = setTimeout(() => {
      $DeskTopScreen?.classList.add('loaded');
      soundActive && startUpAudio.play()
    }, 100);
    
    return () => clearTimeout(timer); 
  }, []);

  return (
    <section className="DeskTopScreen">
      <h1 className='blind'>girgir portfolio</h1>
      <div
        className="screenInner"
        style={{ background: getWallpaperBackground(wallpaper.id, wallpaper.display) }}
      >
        <Background/>
        <Start />
        <ScreenSaver />
        <BlueScreen />
      </div>
    </section>
  )
}

export default DeskTop;