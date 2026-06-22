import { useEffect, useRef } from "react";
import BackButton from "../components/BackButton";
import FifiAnimation from "../animations/Fifi.json";
import {
  TransformWrapper,
  TransformComponent,
  type ReactZoomPanPinchRef,
} from "react-zoom-pan-pinch";
import { useNavigate } from "react-router-dom";

import * as LottieModule from "lottie-react";

const Lottie = (
  LottieModule as unknown as {
    default: { default: typeof LottieModule.default };
  }
).default.default;

const IMAGE_WIDTH = 13155;
const IMAGE_HEIGHT = 4385;

const Tour = () => {
  const transformRef = useRef<ReactZoomPanPinchRef | null>(null);
  const navigate = useNavigate();

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/Tour/cloud.mp3");

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      audioRef.current?.play();
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const screenW = window.innerWidth;
    const screenH = window.innerHeight;

    // Initial scale (fit full image)
    const initialScale = window.innerHeight / IMAGE_HEIGHT;

    // Wait for cloud animation
    setTimeout(() => {
      if (!transformRef.current) return;

      const targetScale = initialScale * 1.25;

      const targetX = screenW / 2 - (IMAGE_WIDTH / 2) * targetScale;

      const targetY = screenH - IMAGE_HEIGHT * targetScale;

      transformRef.current.setTransform(
        targetX,
        targetY,
        targetScale,
        2500,
        "easeInOutQuad",
      );
    }, 4000);
  }, []);

  const initialScale = window.innerHeight / IMAGE_HEIGHT;
  const locations = [
    {
      id: 1,
      name: "Library",
      l: 400,
      t: 1700,
      width: 1700,
      height: 2000,
      path: "/library",
      bg: "green",
    },
    {
      id: 2,
      name: "Mall",
      l: 2300,
      t: 1600,
      width: 1600,
      height: 1000,
      path: "/mall",
      bg: "blue",
    },
    {
      id: 3,
      name: "Cafe",
      r: 1800,
      t: 1200,
      width: 1700,
      height: 1000,
      path: "/cafe",
      bg: "red",
    },
    {
      id: 4,
      name: "Hospital",
      r: 50,
      t: 1000,
      width: 1500,
      height: 1000,
      path: "/hopital",
      bg: "gray",
    },
    {
      id: 6,
      name: "Theatre",
      r: 550,
      b: 500,
      width: 1900,
      height: 1500,
      path: "/theatre",
      bg: "yellow",
    },
    {
      id: 7,
      name: "School",
      r: 1700,
      t: 120,
      width: 1150,
      height: 500,
      path: "/school",
      bg: "orange",
    },
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <BackButton />

      {/* Fifi */}

      <Lottie
        animationData={FifiAnimation}
        loop
        className="absolute bottom-5 left-5 w-40 z-10"
      />

      <TransformWrapper
        ref={transformRef}
        initialScale={initialScale}
        minScale={initialScale}
        maxScale={2}
        centerOnInit
        limitToBounds={true}
        centerZoomedOut={true}
        wheel={{
          step: 0.001,
        }}
        doubleClick={{ disabled: true }}
        pinch={{ step: 0.3 }}
      >
        <TransformComponent
          wrapperStyle={{
            width: "100vw",
            height: "100vh",
          }}
        >
          <img
            src="/Tour/tour.png"
            draggable={false}
            className="max-w-none select-none"
          />
          {locations.map((item) => (
            <button
              key={item.id}
              className="absolute "
              style={{
                left: item.l,
                top: item.t,
                right: item.r,
                bottom: item.b,
                width: item.width,
                height: item.height,
                // backgroundColor: item.bg,
              }}
              onClick={() => navigate(item.path)}
            />
          ))}
          <div>
            <div>
              <h1
                className="absolute text-[200px] font-black text-[#FFD93D] drop-shadow-[5px_5px_0_#421E26] rotate-12"
                style={{
                  right: 3800,
                  bottom: 450,
                  width: 1150,
                  height: 500,
                }}
              >
                Take a Tour! 
              </h1>
            </div>
            <div>
              <h1
                className="absolute text-[200px] font-black text-[#FFD93D] drop-shadow-[5px_5px_0_#421E26]  -rotate-12"
                style={{
                  left: 3950,
                  bottom: 450,
                  width: 1150,
                  height: 500,
                }}
                onClick={() => navigate("/auth/signup")}
              >
                Join us!
              </h1>
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* Clouds */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-40">
        <img
          src="/Tour/cloud 1.png"
          className="absolute -bottom-60 -left-40 w-[70%] animate-cloud1"
        />

        <img
          src="/Tour/cloud 2.png"
          className="absolute top-0 -left-40 w-[70%] animate-cloud2"
        />

        <img
          src="/Tour/cloud 3.png"
          className="absolute -bottom-80 -right-20 w-[70%] animate-cloud3"
        />

        <img
          src="/Tour/cloud 4.png"
          className="absolute top-0 -right-20 w-[70%] animate-cloud4"
        />
      </div>
    </div>
  );
};

export default Tour;