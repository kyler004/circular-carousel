import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CircularCarousel = () => {
  const [rotation, setRotation] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
      title: "Mountain",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop",
      title: "Ocean",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
      title: "Forest",
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop",
      title: "Valley",
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=400&fit=crop",
      title: "Desert",
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=400&fit=crop",
      title: "Lake",
    },
  ];

  const angleStep = 360 / images.length;

  const rotate = (direction) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setRotation(
      (prev) => prev + (direction === "next" ? -angleStep : angleStep)
    );
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-white text-center mb-12">
          Circular Carousel
        </h1>

        <div className="relative flex items-center justify-center">
          {/* Carousel Container */}
          <div className="relative w-125 h-125">
            {/* Circle Track */}
            <div
              className="absolute inset-0 transition-transform duration-600 ease-out"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {images.map((image, index) => {
                const angle = index * angleStep;
                const radius = 200;
                const x = Math.cos(((angle - 90) * Math.PI) / 180) * radius;
                const y = Math.sin(((angle - 90) * Math.PI) / 180) * radius;

                const currentRotation = rotation % 360;
                const itemAngle = (angle - currentRotation + 360) % 360;
                const isFront = itemAngle < 90 || itemAngle > 270;

                return (
                  <div
                    key={image.id}
                    className="absolute transition-all duration-600 ease-out"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${-rotation}deg)`,
                      zIndex: isFront ? 10 : 1,
                    }}
                  >
                    <div
                      className={`relative group ${
                        isFront ? "scale-100" : "scale-75 opacity-60"
                      } transition-all duration-600`}
                    >
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-32 h-32 rounded-2xl object-cover shadow-2xl border-4 border-white/20"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="absolute bottom-2 left-0 right-0 text-white text-sm font-semibold text-center">
                          {image.title}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Decoration */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-linear-to-br from-purple-500/20 to-pink-500/20 border-2 border-white/10 backdrop-blur-sm"></div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => rotate("prev")}
            disabled={isAnimating}
            className="absolute left-0 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          <button
            onClick={() => rotate("next")}
            disabled={isAnimating}
            className="absolute right-0 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* Info Text */}
        <p className="text-white/60 text-center mt-12 text-sm">
          Click the arrows to rotate the carousel
        </p>
      </div>
    </div>
  );
};

export default CircularCarousel;
