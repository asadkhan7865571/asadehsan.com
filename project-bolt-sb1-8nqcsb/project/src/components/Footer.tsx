import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-rose-900 text-rose-100 py-8">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-5 h-5 fill-current" />
          <span className="font-serif">Deepika & Me</span>
          <Heart className="w-5 h-5 fill-current" />
        </div>
        <p className="text-sm opacity-75">Forever & Always</p>
      </div>
    </footer>
  );
};