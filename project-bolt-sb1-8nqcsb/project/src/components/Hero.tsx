import { Heart } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-rose-100 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
      <div className="z-10 text-center px-4">
        <Heart className="w-16 h-16 text-rose-500 mx-auto mb-6 animate-pulse" />
        <h1 className="text-5xl md:text-7xl font-bold text-rose-900 mb-4 font-serif">Deepika</h1>
        <p className="text-xl md:text-2xl text-rose-700 italic max-w-2xl mx-auto">
          "In your eyes, I found my home. In your heart, I found my love. In you, I found my everything."
        </p>
      </div>
    </div>
  );
};