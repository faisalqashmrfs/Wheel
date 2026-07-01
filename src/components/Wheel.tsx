import { useRef, useState, useEffect } from "react";
import CustomButton from "./CustomButton";
import { useNavigate } from "react-router-dom";
import { Fireworks } from "fireworks-js";
import Notification from "./Notification";
import { sendUserResult } from "../services/api";

const fixedPrizes = [
  "حسم 5%", "حسم 15%", "حسم 40%", "حسم 5%", "حسم 30%",
  "حسم 10%", "حسم 15%", "حسم 20%", "حسم 10%", "حسم 20%",
];

const colors = [
  "#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF",
  "#E1BAED", "#FFBAED", "#BAFFD9", "#FFBACD", "#C4C4FF",
];

function generateDeviceId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export default function Wheel() {
  const wheelRef = useRef<HTMLDivElement>(null);
  const fireworksRef = useRef<Fireworks | null>(null);
  const fireworksContainerRef = useRef<HTMLDivElement>(null);

  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [shuffledPrizes, setShuffledPrizes] = useState<string[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [fireworksVisible, setFireworksVisible] = useState(false);

  const navigate = useNavigate();
  const sliceDeg = 360 / fixedPrizes.length;

  
  const [deviceId] = useState<string>(() => {
    const savedId = localStorage.getItem("deviceId");
    if (savedId) return savedId;
    const newId = generateDeviceId();
    localStorage.setItem("deviceId", newId);
    return newId;
  });

  const showNotification = (msg: string) => setNotification(msg);

  useEffect(() => {
    setShuffledPrizes(fixedPrizes);
  }, []);

  const clearActiveClass = () => {
    if (!wheelRef.current) return;
    const slices = wheelRef.current.querySelectorAll(".slice");
    slices.forEach(slice => slice.classList.remove("active"));
  };

  const setActiveSlice = (index: number) => {
    if (!wheelRef.current) return;
    clearActiveClass();
    const slice = wheelRef.current.querySelectorAll(".slice")[index];
    if (slice) slice.classList.add("active");
  };

  const spin = async () => {
    if (result) {
      navigate("/final");
      return;
    }

    if (isSpinning) return;

    const token = localStorage.getItem("token");
    if (!token) {
      showNotification("يرجى تسجيل الدخول أولاً");
      return;
    }

    setIsSpinning(true);

    try {
      const res = await sendUserResult(
        { result: "طلب تجربة" },
        token,
        deviceId
      );
      console.log("API Response:", res);
      const fixedWinningIndex = res.index;
      const fullRotations = 5;
      const stopAngle = 252 - fixedWinningIndex * sliceDeg - sliceDeg / 2;
      const targetAngle = 360 * fullRotations + stopAngle;

      if (wheelRef.current) {
        wheelRef.current.animate(
          [
            { transform: `rotate(${rotation}deg)` },
            { transform: `rotate(${rotation + targetAngle}deg)` },
          ],
          {
            duration: 4000,
            easing: "cubic-bezier(0.33, 1, 0.68, 1)",
            fill: "forwards",
          }
        );
      }

      const newRotation = (rotation + targetAngle) % 360;
      setRotation(newRotation);

      setTimeout(() => {
        setResult(fixedPrizes[fixedWinningIndex]);
        setActiveSlice(fixedWinningIndex);
        setActiveIndex(fixedWinningIndex);
        setIsSpinning(false);
      }, 4000);
    } catch (err: any) {
      showNotification(err.message || "لقد قمت بتجربة حظك معنا في وقت سابق.");
      setIsSpinning(false);
    }
  };

  const wheelBackground = `conic-gradient(${shuffledPrizes
    .map((_, i) =>
      `${colors[i % colors.length]} ${i * sliceDeg}deg ${(i + 1) * sliceDeg}deg`
    )
    .join(", ")})`;

  // Start fireworks when result appears
  useEffect(() => {
    if (result) {
      setFireworksVisible(true);
      document.body.style.overflow = "hidden";
    }
  }, [result]);

  // Manage fireworks appearance/disappearance
  useEffect(() => {
    if (fireworksVisible && fireworksContainerRef.current) {
      fireworksRef.current = new Fireworks(fireworksContainerRef.current, {
        //@ts-ignore
        speed: 3,
        acceleration: 1.05,
        friction: 0.95,
        gravity: 5,
        particles: 100,
        traceLength: 30,
        explosionRadius: 150,
        autoresize: true,
      });

      fireworksRef.current.start();

      const timer = setTimeout(() => {
        fireworksRef.current?.stop();
        fireworksRef.current = null;
        document.body.style.overflow = "visible";
        setFireworksVisible(false);
      }, 4000);

      return () => {
        clearTimeout(timer);
        fireworksRef.current?.stop();
        fireworksRef.current = null;
        document.body.style.overflow = "visible";
        setFireworksVisible(false);
      };
    }
  }, [fireworksVisible]);

  return (
    <div className="relative flex flex-col justify-center items-center w-[290px] min-[560px]:w-[400px] aspect-square mx-auto mt-[70px] min-[540px]:mt-[5dvh] xl:mt-[3dvh]">
      {notification && (
        <Notification message={notification} onClose={() => setNotification(null)} />
      )}

      {fireworksVisible && (
        <div
          ref={fireworksContainerRef}
          className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-300 opacity-100"
          style={{ width: "100vw", height: "100vh" }}
        />
      )}

      <div className="absolute top-[-11px] left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-primary z-10" />

      <div
        ref={wheelRef}
        className="relative z-10 w-full h-full rounded-full border-4 border-black flex items-center justify-center"
        style={{ background: wheelBackground }}
      >
        {shuffledPrizes.map((label, i) => {
          const angle = i * sliceDeg + sliceDeg / 2;
          return (
            <div
              dir="rtl"
              key={i}
              className={`slice absolute left-1/2 top-1/2 origin-top-left text-[14px] min-[560px]:text-xl font-tajawal select-none transition-colors duration-300 ${
                i === activeIndex ? "font-bold" : ""
              }`}
              style={{
                transform: `rotate(${angle + 12}deg) translateX(110%) translateY(-10%)`,
                transformOrigin: "0% 0%",
              }}
            >
              {label}
            </div>
          );
        })}
      </div>

      <CustomButton
        label={`${result ? "متابعة" : "دورها دور"}`}
        onClick={spin}
        className={`mt-7 min-[560px]:mt-[3.7dvh] min-h-[6.5dvh] w-[277px] min-[560px]:w-[465px] text-[20px] min-[540px]:text-3xl md:text-[32px] ${
          result ? "!bg-dark text-white" : ""
        }`}
        disabled={isSpinning}
      />

      <p dir="rtl" className="text-[16px] max-[560px]w-[264px] min-[560px]:text-2xl pt-[3dvh] text-center font-tajawal">
        لا تنسَ أن تأخذ لقطة شاشة وتحتفظ بها
      </p>

      {result && (
        <p
          dir="rtl"
          className="text-center mt-[1.5dvh] text-[12px] min-[560px]:text-2xl font-bold text-primary animate-bounce font-tajawal z-10 relative"
        >
          🎉 حصلت على {result} !
        </p>
      )}
    </div>
  );
}
