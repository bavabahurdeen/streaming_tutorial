import shaka from "shaka-player/dist/shaka-player.ui";
import "shaka-player/dist/controls.css";
import { useEffect, useRef } from "react";
export default function ShakaPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<shaka.Player | null>(null);
  useEffect(() => {
    shaka.polyfill.installAll();
    const video = videoRef.current;
    const container = containerRef.current;
    const player = new shaka.Player(video);
    if(!container || !video ) return
    playerRef.current = player;
    player
      .load(
        "https://storage.googleapis.com/shaka-demo-assets/angel-one/dash.mpd"
      )
      .then(() => {
        console.log("The video has now been loaded!");
      })
      .catch((error) => {
        console.error("Error code", error.code, "object", error);
      });
    player.configure({
      streaming: {
        rebufferingGoal: 8,
        bufferingGoal: 30,
        stallThreshold: 1,  
      },
      abr: {
        enabled: true,
        defaultBandwidthEstimate: 5_000_000,
        switchInterval: 4,
      },
    });
 
    const ui = new shaka.ui.Overlay(player, container, video);
    ui.getControls();
    const keyBoardHandler = (e:KeyboardEvent) => {
      switch (e.key) {
     
        case "ArrowRight":
          if (video) {
            video.currentTime += 5;
          }

          break;
        case "ArrowLeft":
          if (video) {
            video.currentTime -= 5;
          }

          break;

        case "ArrowUp":
            e.preventDefault()
          if (video) {
            video.volume = Math.min(1, video.volume + 0.05);
          }
          break;
        case "ArrowDown":
            e.preventDefault()
          if (video) {
            video.volume = Math.max(0, video.volume - 0.05);
          }
          break;
        case "f":
        case "F":
          if (video) {
            if (!document.fullscreenElement) video.requestFullscreen();
            else document.exitFullscreen();
          }

          break;
        case "m":
        case "M":
          if (video) {
            video.muted = !video.muted;
          }
          break;

      
        default:
          break;
      }
    };
    window.addEventListener("keydown", keyBoardHandler);
    return () => {
      window.removeEventListener("keydown", keyBoardHandler);
      player.destroy();
      ui.destroy();
    };
  },[]);
  return (
 <div
  ref={containerRef}
  className="shaka-video-container h-[500px] w-full"
  style={{ backgroundColor: "black" }}
>
  <video
    ref={videoRef}
    className="w-1/2"
    tabIndex={0}        
  ></video>
</div>

  );
}
