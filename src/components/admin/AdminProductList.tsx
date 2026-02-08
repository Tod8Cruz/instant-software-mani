'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DbProduct } from '@/types/product';

interface AdminProductListProps {
  initialProducts: DbProduct[];
}

export function AdminProductList({ initialProducts }: AdminProductListProps) {
  const [products, setProducts] = useState<DbProduct[]>(initialProducts);
  const router = useRouter();

  const toggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: !currentActive }),
      });
      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === id ? { ...p, is_active: !currentActive } : p))
        );
      }
    } catch {
      alert('오류가 발생했습니다.');
    }
  };

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`"${name}" 상품을 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.`)) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        const data = await res.json();
        alert('오류: ' + data.error);
      }
    } catch {
      alert('네트워크 오류');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif', background: '#f9f9f9', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #333', paddingBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
        <h2 style={{ margin: 0 }}>상품 관리</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link href="/admin" style={{ fontSize: '13px', color: '#666', textDecoration: 'none', border: '1px solid #ddd', padding: '6px 12px', borderRadius: '4px', background: '#fff' }}>
            주문 관리
          </Link>
          <Link href="/admin/products/new" style={{ fontSize: '13px', color: '#fff', textDecoration: 'none', padding: '6px 12px', borderRadius: '4px', background: '#333', fontWeight: 600 }}>
            + 새 상품
          </Link>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', fontSize: '14px' }}>
        <thead>
          <tr>
            {['썸네일', 'ID', '이름', '타입', '크기', '순서', '상태', '관리'].map((h) => (
              <th key={h} style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                등록된 상품이 없습니다.
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id} style={{ opacity: p.is_active ? 1 : 0.5 }}>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '4px', background: '#f5f5f5' }} />
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px', fontFamily: 'monospace', fontSize: '12px' }}>
                  {p.id}
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px', fontWeight: 500 }}>
                  {p.name}
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px' }}>
                  <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 600, background: p.type === 'repeat' ? '#dbeafe' : '#fce7f3', color: p.type === 'repeat' ? '#1d4ed8' : '#be185d' }}>
                    {p.type}
                  </span>
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px', fontSize: '12px', color: '#666' }}>
                  {p.width}x{p.height}
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px', textAlign: 'center' }}>
                  {p.sort_order}
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px' }}>
                  <button
                    onClick={() => toggleActive(p.id, p.is_active)}
                    style={{ padding: '3px 8px', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '11px', fontWeight: 600, background: p.is_active ? '#e6fffa' : '#fee2e2', color: p.is_active ? '#059669' : '#dc2626' }}
                  >
                    {p.is_active ? '활성' : '비활성'}
                  </button>
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px 10px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={() => router.push(`/admin/products/${p.id}`)}
                      style={{ padding: '4px 8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: 600, background: '#0070f3', color: '#fff' }}
                    >
                      수정
                    </button>
                    <button
                      onClick={() => router.push(`/admin/products/new?duplicate=${p.id}`)}
                      style={{ padding: '4px 8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: 600, background: '#7c3aed', color: '#fff' }}
                    >
                      복제
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id, p.name)}
                      style={{ padding: '4px 8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: 600, background: '#ef4444', color: '#fff' }}
                    >
                      삭제
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
