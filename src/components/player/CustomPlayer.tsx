"use client";

import { useRef, useState } from "react";

export default function CustomPlayer({
  videoUrl,
}: {
  videoUrl: string;
}) {

  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [loading, setLoading] = useState(true);
  const [tapSide, setTapSide] = useState("");

  const playPause = () => {

    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }

  };

  const forward = () => {

    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }

  };

  const backward = () => {

    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }

  };

  const fullscreen = () => {

    if (videoRef.current) {
      videoRef.current.requestFullscreen();
    }

  };

  const handleVolume = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const value = Number(e.target.value);

    setVolume(value);

    if (videoRef.current) {
      videoRef.current.volume = value;
    }

  };

  const handleDoubleTap = (side:string)=>{

    if(side==="right"){

      forward();
      setTapSide("+10s");

    }else{

      backward();
      setTapSide("-10s");

    }

    setTimeout(()=>{

      setTapSide("");

    },1000);

  }

  const formatTime=(time:number)=>{

    const mins=Math.floor(time/60);
    const secs=Math.floor(time%60);

    return `${mins}:${secs<10?"0":""}${secs}`;

  }

  return (

<div className="w-full max-w-6xl mx-auto">

<div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-lg">

{loading && (

<div className="absolute inset-0 flex items-center justify-center bg-black z-30">
Loading...
</div>

)}

<div
className="absolute left-0 top-0 w-1/2 h-full z-20"
onDoubleClick={()=>handleDoubleTap("left")}
/>

<div
className="absolute right-0 top-0 w-1/2 h-full z-20"
onDoubleClick={()=>handleDoubleTap("right")}
/>

{tapSide &&(

<div className="absolute inset-0 z-30 flex items-center justify-center text-white text-4xl font-bold pointer-events-none">
{tapSide}
</div>

)}

<video
ref={videoRef}
src={videoUrl}
className="w-full h-full object-cover"
onPlay={()=>setPlaying(true)}
onPause={()=>setPlaying(false)}
onTimeUpdate={()=>
setCurrentTime(
videoRef.current?.currentTime||0
)
}
onLoadedMetadata={()=>{

setDuration(
videoRef.current?.duration||0
);

setLoading(false);

}}
/>

</div>

<div className="bg-gray-900 rounded-xl p-4 mt-4 flex flex-wrap justify-center items-center gap-4">

<button
onClick={playPause}
className="bg-cyan-500 px-4 py-2 rounded-lg"
>
{playing ? "Pause":"Play"}
</button>

<button
onClick={backward}
className="bg-gray-700 px-4 py-2 rounded-lg"
>
-10s
</button>

<button
onClick={forward}
className="bg-gray-700 px-4 py-2 rounded-lg"
>
+10s
</button>

<button
onClick={fullscreen}
className="bg-gray-700 px-4 py-2 rounded-lg"
>
Fullscreen
</button>

<div className="flex items-center gap-2">

<span>🔊</span>

<input
type="range"
min="0"
max="1"
step="0.1"
value={volume}
onChange={handleVolume}
/>

</div>

<div className="font-semibold">

{formatTime(currentTime)}
{" / "}
{formatTime(duration)}

</div>

</div>

</div>

)

}