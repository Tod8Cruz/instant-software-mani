'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/constants/products';
import { ProductId } from '@/types/product';
import { EditorContainer } from '@/components/editor/EditorContainer';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useEffect } from 'react';

interface EditorPageProps {
  params: Promise<{
    productId: string;
  }>;
}

export default function EditorPage({ params }: EditorPageProps) {
  const { productId } = use(params);
  const { language } = useLanguage();

  // Prevent context menu and other user actions
  useEffect(() => {
    const preventContextMenu = (e: MouseEvent) => e.preventDefault();
    const preventDragStart = (e: DragEvent) => e.preventDefault();
    const preventSelectStart = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
        e.preventDefault();
      }
    };
    const preventDevTools = (e: KeyboardEvent) => {
      if (
        e.keyCode === 123 || // F12
        (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'p')) ||
        (e.ctrlKey && e.shiftKey && e.keyCode === 'I'.charCodeAt(0))
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', preventContextMenu);
    document.addEventListener('dragstart', preventDragStart);
    document.addEventListener('selectstart', preventSelectStart);
    document.addEventListener('keydown', preventDevTools);

    return () => {
      document.removeEventListener('contextmenu', preventContextMenu);
      document.removeEventListener('dragstart', preventDragStart);
      document.removeEventListener('selectstart', preventSelectStart);
      document.removeEventListener('keydown', preventDevTools);
    };
  }, []);

  // Validate product ID
  if (!(productId in PRODUCTS)) {
    notFound();
  }

  const product = PRODUCTS[productId as ProductId];

  // Get localized product name
  const getProductName = () => {
    if (language === 'en') return product.name_en;
    if (language === 'ja') return product.name_ja;
    return product.name;
  };

  return (
    <div className="wrap">
      <EditorContainer product={product} productName={getProductName()} />
    </div>
  );
}
