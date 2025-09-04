import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  Star,
  Sparkles,
  Gift,
  Music,
  Crown,
  Flower2,
  Zap,
  Cake,
  PartyPopper,
} from "lucide-react";

const BirthdaySurprise = () => {
  // --- Estados principales ---
  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState(5);
  const [finalCountdown, setFinalCountdown] = useState(3);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [isFinalCountingDown, setIsFinalCountingDown] = useState(false);

  // --- Estados de visualización ---
  const [showHearts, setShowHearts] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [showBirthdayMessage, setShowBirthdayMessage] = useState(false);
  const [showCrown, setShowCrown] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const [showLightning, setShowLightning] = useState(false);
  const [showStars, setShowStars] = useState(false);
  const [showSpecialEffects, setShowSpecialEffects] = useState(false);

  // --- Estados de contenido ---
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showSpecialMessage, setShowSpecialMessage] = useState(false);

  // --- Referencias de audio ---
  const backgroundMusicRef = useRef(null);
  const openGiftSFXRef = useRef(null);
  const explosionSFXRef = useRef(null);

  // --- Configuración personalizable ---
  const config = {
    birthdayPersonName: "Denys",
    yourName: "Junito",
    backgroundMusicUrl: "/happy-birthday-334876.mp3", // Usar el audio local
    openGiftSFXUrl:
      "https://cdn.pixabay.com/download/audio/2022/03/15/audio_b2875b8e99.mp3?filename=pop-click-2-18659.mp3",
    explosionSFXUrl:
      "https://cdn.pixabay.com/download/audio/2021/08/04/audio_3d1a84f506.mp3?filename=fireworks-8-41822.mp3",
  };

  // --- Contenido del regalo ---
  const birthdayWishes = [
    "Increíble",
    "Maravilloso",
    "Fantástico",
    "Inolvidable",
    "Espectacular",
    "Mágico",
    "Genial",
    "Lleno de Alegría",
    "Lleno de Sorpresas",
    "Perfecto",
  ];

  const specialMessages = [
    "¡Que todos tus deseos se hagan realidad! 🎂",
    "¡Un año más de aventuras te espera! ✨",
    "¡Espero que tengas un día tan increíble como tú! 🌟",
    "¡Brindo por ti y por un año fantástico! 🥂",
    "¡Feliz vuelta al sol! ☀️",
    "¡Gracias por ser una persona tan especial! 🥰",
    "¡Mi corazón te desea lo mejor hoy y siempre! 💓",
  ];

  // --- Funciones de audio ---
  const playAudio = (audioRef) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .catch((e) => console.error("Error al reproducir audio:", e));
    }
  };

  const stopAudio = (audioRef) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // --- Manejador de eventos (VERSIÓN CORREGIDA) ---
  const handleOpenGift = () => {
    if (currentStep === 0) {
      // 1. Reproduce los audios que deben sonar inmediatamente.
      // La interacción del usuario (el clic) da el permiso necesario.
      playAudio(openGiftSFXRef);
      playAudio(backgroundMusicRef);

      // 2. "Prepara" o "desbloquea" el audio que se usará más tarde (la explosión).
      // Esto es crucial para que pueda sonar dentro de un setTimeout sin ser bloqueado.
      if (explosionSFXRef.current) {
        explosionSFXRef.current.play().catch(() => {}); // Intenta reproducir
        explosionSFXRef.current.pause(); // Pausa inmediatamente
      }

      // 3. Continúa con la lógica de la aplicación.
      setCurrentStep(1);
      setIsCountingDown(true);
    }
  };

  // --- Efectos ---
  // Reproducir música de fondo al montar el componente
  useEffect(() => {
    if (backgroundMusicRef.current) {
      backgroundMusicRef.current.volume = 0.5;
      backgroundMusicRef.current.play().catch(() => {});
    }
  }, []);
  useEffect(() => {
    if (!isCountingDown || countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [isCountingDown, countdown]);

  useEffect(() => {
    if (isCountingDown && countdown === 0) {
      setIsCountingDown(false);
      if (backgroundMusicRef.current) backgroundMusicRef.current.volume = 0.2;
      setShowExplosion(true);
      setShowLightning(true);
      playAudio(explosionSFXRef);
      setTimeout(() => {
        setShowExplosion(false);
        setShowLightning(false);
        setCurrentStep(2);
        setShowHearts(true);
        setShowFlowers(true);
        setShowStars(true);
        if (backgroundMusicRef.current) backgroundMusicRef.current.volume = 1;
        setTimeout(() => setShowWords(true), 1000);
        setTimeout(() => {
          setCurrentStep(3);
          setIsFinalCountingDown(true);
        }, 10000);
      }, 1000);
    }
  }, [isCountingDown, countdown]);

  useEffect(() => {
    if (!isFinalCountingDown || finalCountdown <= 0) return;
    const timer = setTimeout(() => setFinalCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [isFinalCountingDown, finalCountdown]);

  useEffect(() => {
    if (isFinalCountingDown && finalCountdown === 0) {
      setIsFinalCountingDown(false);
      setTimeout(() => {
        setCurrentStep(4);
        setShowBirthdayMessage(true);
        setShowCrown(true);
        setShowSpecialEffects(true);
      }, 500);
    }
  }, [isFinalCountingDown, finalCountdown]);

  useEffect(() => {
    if (!showWords || currentStep !== 2) return;
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % birthdayWishes.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [showWords, currentStep, birthdayWishes.length]);

  useEffect(() => {
    if (currentStep === 2 && showWords) {
      const timer = setTimeout(() => {
        setShowSpecialMessage(true);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, showWords]);

  useEffect(() => {
    return () => {
      stopAudio(backgroundMusicRef);
      stopAudio(openGiftSFXRef);
      stopAudio(explosionSFXRef);
    };
  }, []);

  // --- Componentes auxiliares (sin cambios) ---
  const FloatingHeart = ({ delay, x, y }) => (
    <div
      className={`absolute text-pink-500 animate-bounce ${
        showHearts ? "opacity-100" : "opacity-0"
      }`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}ms`,
        animationDuration: "2s",
      }}
    >
      <Heart className="w-6 h-6 fill-current" />
    </div>
  );

  const Particle = ({ delay, x, y }) => (
    <div
      className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}ms`,
        animationDuration: "1.5s",
      }}
    />
  );

  const FloatingStar = ({ delay, x, y }) => (
    <div
      className={`absolute text-yellow-400 animate-spin ${
        showStars ? "opacity-100" : "opacity-0"
      }`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}ms`,
        animationDuration: "3s",
      }}
    >
      <Star className="w-4 h-4 fill-current" />
    </div>
  );

  const FloatingFlower = ({ delay, x, y }) => (
    <div
      className={`absolute text-pink-400 animate-spin ${
        showFlowers ? "opacity-100" : "opacity-0"
      }`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}ms`,
        animationDuration: "4s",
      }}
    >
      <Flower2 className="w-5 h-5" />
    </div>
  );

  const LightningEffect = () => (
    <div
      className={`absolute inset-0 ${
        showLightning ? "opacity-100" : "opacity-0"
      } transition-opacity duration-200`}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="absolute text-yellow-300 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 500}ms`,
          }}
        >
          <Zap className="w-8 h-8" />
        </div>
      ))}
    </div>
  );

  const ExplosionEffect = () => (
    <div
      className={`absolute inset-0 ${
        showExplosion ? "opacity-100" : "opacity-0"
      } transition-opacity duration-500`}
    >
      <div className="absolute inset-0 bg-white opacity-50 rounded-full animate-pulse" />
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          className="absolute w-4 h-4 bg-yellow-400 rounded-full animate-ping"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 500}ms`,
            animationDuration: "1s",
          }}
        />
      ))}
    </div>
  );

  const RainbowText = ({ children, className }) => (
    <span className={`${className} animate-rainbow`}>{children}</span>
  );

  const SpecialEffects = () => (
    <div
      className={`absolute inset-0 ${
        showSpecialEffects ? "opacity-100" : "opacity-0"
      } transition-opacity duration-1000`}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="absolute animate-ping"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1000}ms`,
          }}
        >
          <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full" />
        </div>
      ))}
    </div>
  );

  // --- Renderizado de pasos ---
  const renderWelcomeStep = () => (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="mb-8 relative">
        <Gift className="w-32 h-32 mx-auto text-pink-300 mb-6 animate-bounce" />
        <div className="absolute inset-0 border-4 border-pink-400 border-t-transparent rounded-full animate-spin" />
      </div>
      <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 mb-8 animate-pulse">
        ¡Tienes una Sorpresa!
      </h1>
      <p className="text-xl md:text-2xl text-pink-200 mb-8 animate-fadeIn">
        Algo muy especial te está esperando...
      </p>
      <button
        onClick={handleOpenGift}
        className="px-12 py-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-xl rounded-full shadow-2xl hover:shadow-pink-500/50 transform hover:scale-110 transition-all duration-300 animate-pulse hover:animate-none"
      >
        <PartyPopper className="inline-block w-6 h-6 mr-2" /> ¡Abrir Sorpresa!
      </button>
      <div className="mt-4 text-sm text-pink-200 flex items-center justify-center">
        <Music className="w-4 h-4 mr-2" /> La música comenzará al abrir.
      </div>
    </div>
  );

  const renderCountdownStep = () => (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="mb-8">
        <Sparkles className="w-24 h-24 mx-auto text-yellow-400 animate-spin" />
      </div>
      <h2 className="text-3xl md:text-4xl text-white mb-12 animate-pulse">
        Preparando la sorpresa...
      </h2>
      <div className="relative">
        <div
          className={`text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 animate-bounce ${
            countdown <= 3 ? "animate-pulse" : ""
          }`}
          style={{
            textShadow: "0 0 50px rgba(255, 255, 255, 0.8)",
            transform: `scale(${countdown <= 3 ? 1.2 : 1})`,
            transition: "transform 0.3s ease",
          }}
        >
          {countdown}
        </div>
        {countdown <= 3 && (
          <div className="absolute inset-0 animate-ping">
            <div className="text-9xl md:text-[12rem] font-bold text-white opacity-20">
              {countdown}
            </div>
          </div>
        )}
      </div>
      <p className="text-xl text-pink-200 mt-8 animate-pulse">
        {countdown === 1 ? "¡Aquí viene!" : "Cuenta regresiva..."}
      </p>
    </div>
  );

  const renderMainGiftStep = () => (
    <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
      <div className="mb-8">
        <div className="relative">
          <Star
            className="w-40 h-40 mx-auto text-yellow-400 animate-spin"
            style={{ animationDuration: "4s" }}
          />
          <Heart className="w-16 h-16 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-pink-500 animate-pulse fill-current" />
        </div>
      </div>
      <div className="mb-12">
        <RainbowText className="text-7xl md:text-9xl font-bold animate-bounce">
          {config.birthdayPersonName}
        </RainbowText>
      </div>
      {showWords && (
        <div className="h-32 flex flex-col items-center justify-center overflow-hidden">
          <div className="text-2xl text-white mb-2">Te deseo un día...</div>
          <div className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 animate-wordSlide text-center">
            {birthdayWishes[currentWordIndex]}
          </div>
        </div>
      )}
      {showSpecialMessage && (
        <div className="mt-8 text-center animate-fadeIn">
          <div className="text-2xl md:text-3xl text-yellow-300 font-semibold mb-4 animate-pulse">
            {specialMessages[currentWordIndex % specialMessages.length]}
          </div>
        </div>
      )}
    </div>
  );

  const renderPreFinalStep = () => (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="mb-8">
        <div className="relative">
          <PartyPopper
            className="w-32 h-32 mx-auto text-pink-500 animate-pulse"
            style={{ filter: "drop-shadow(0 0 20px rgba(236, 72, 153, 0.6))" }}
          />
          <div className="absolute inset-0 border-4 border-pink-400 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
      <h2 className="text-3xl md:text-4xl text-pink-200 mb-8 animate-pulse">
        ¡Y la sorpresa final es...!
      </h2>
      <p className="text-2xl md:text-3xl text-white mb-12 animate-bounce">
        Prepárate... 🎉
      </p>
      <div className="relative">
        <div
          className={`text-8xl md:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-red-500 to-purple-500 animate-bounce ${
            finalCountdown <= 2 ? "animate-pulse" : ""
          }`}
          style={{
            textShadow: "0 0 40px rgba(255, 255, 255, 0.8)",
            transform: `scale(${finalCountdown <= 2 ? 1.3 : 1})`,
            transition: "transform 0.3s ease",
          }}
        >
          {finalCountdown}
        </div>
      </div>
    </div>
  );

  const renderBirthdayStep = () => (
    <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn text-center">
      <div className="mb-12 relative">
        {showCrown && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 animate-bounce">
            <Crown
              className="w-16 h-16 text-yellow-400"
              style={{ filter: "drop-shadow(0 0 15px #facc15)" }}
            />
          </div>
        )}
        <Cake
          className="w-64 h-64 mx-auto text-pink-400 animate-pulse"
          style={{
            filter: "drop-shadow(0 0 30px rgba(244, 114, 182, 0.7))",
            animationDuration: "2s",
          }}
        />
      </div>
      <div className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 animate-pulse mb-8">
        ¡¡Feliz Cumpleaños!!
      </div>
      <div className="text-3xl md:text-4xl text-white animate-fadeIn mb-6">
        🎂 Que tengas un día maravilloso, {config.birthdayPersonName} 🎂
      </div>
      <div className="text-xl md:text-2xl text-yellow-300 animate-bounce">
        ✨ Con mucho cariño, {config.yourName} ✨
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return renderWelcomeStep();
      case 1:
        return renderCountdownStep();
      case 2:
        return renderMainGiftStep();
      case 3:
        return renderPreFinalStep();
      case 4:
        return renderBirthdayStep();
      default:
        return renderWelcomeStep();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 overflow-hidden relative">
      <audio
        ref={backgroundMusicRef}
        src={config.backgroundMusicUrl}
        loop
        preload="auto"
      />
      <audio ref={openGiftSFXRef} src={config.openGiftSFXUrl} preload="auto" />
      <audio
        ref={explosionSFXRef}
        src={config.explosionSFXUrl}
        preload="auto"
      />

      <LightningEffect />
      <SpecialEffects />

      {currentStep !== 4 && (
        <>
          {Array.from({ length: 25 }, (_, i) => (
            <Particle
              key={i}
              delay={i * 100}
              x={Math.random() * 100}
              y={Math.random() * 100}
            />
          ))}
          {Array.from({ length: 20 }, (_, i) => (
            <FloatingHeart
              key={i}
              delay={i * 150}
              x={Math.random() * 90}
              y={Math.random() * 90}
            />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <FloatingStar
              key={i}
              delay={i * 200}
              x={Math.random() * 80}
              y={Math.random() * 80}
            />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <FloatingFlower
              key={i}
              delay={i * 300}
              x={Math.random() * 85}
              y={Math.random() * 85}
            />
          ))}
        </>
      )}

      <ExplosionEffect />

      <div className="relative z-10">{renderCurrentStep()}</div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes rainbow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes wordSlide {
          0% {
            opacity: 0;
            transform: translateY(50px) scale(0.8);
          }
          20% {
            opacity: 1;
            transform: translateY(0) scale(1.1);
          }
          80% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-50px) scale(0.8);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-out;
        }
        .animate-wordSlide {
          animation: wordSlide 1.2s ease-in-out infinite;
        }
        .animate-rainbow {
          background: linear-gradient(
            -45deg,
            #ff6b6b,
            #4ecdc4,
            #45b7d1,
            #f9ca24,
            #f0932b,
            #eb4d4b,
            #6c5ce7
          );
          background-size: 400% 400%;
          animation: rainbow 3s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
};

export default BirthdaySurprise;
