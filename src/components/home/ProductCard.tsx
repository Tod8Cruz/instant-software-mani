'use client';

import { Product, ProductId } from '@/types/product';
import { useLanguage } from '../providers/LanguageProvider';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  productId: ProductId;
  product: Product;
}

export function ProductCard({ productId, product }: ProductCardProps) {
  const { language } = useLanguage();
  const router = useRouter();

  const getProductName = () => {
    if (language === 'en') return product.name_en;
    if (language === 'ja') return product.name_ja;
    return product.name;
  };

  const handleClick = () => {
    // Play pop sound
    playPopSound();
    // Navigate to editor
    router.push(`/editor/${productId}`);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-transparent border-none p-0 cursor-pointer flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:scale-110 active:scale-95"
      aria-label={getProductName()}
    >
      <img
        src={product.image}
        alt={getProductName()}
        className="w-auto max-w-[240px] max-h-[500px] object-contain block pointer-events-none transition-[filter] duration-300"
        style={{
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1)) var(--img-filter)',
        }}
      />
    </button>
  );
}

// Pop sound effect (from original implementation)
function playPopSound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    // Silently fail if audio context is not supported
  }
}
