"use client";

export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-black">
      {/* Noise overlay */}
      <div className="noise-overlay"></div>
      
      {/* Floating Gradient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full mix-blend-screen filter blur-[120px] opacity-30 bg-purple-600 animate-pulse-slow"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full mix-blend-screen filter blur-[120px] opacity-20 bg-blue-600 animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-[20%] right-[30%] w-[40%] h-[40%] rounded-full mix-blend-screen filter blur-[100px] opacity-20 bg-pink-600 animate-pulse-slow" style={{ animationDelay: "1s" }}></div>
    </div>
  );
}
