'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Order } from '@/types/order';
import { useLanguage } from '../providers/LanguageProvider';

interface MyPageDashboardProps {
  orders: Order[];
  userName: string;
}

export function MyPageDashboard({ orders, userName }: MyPageDashboardProps) {
  const { t } = useLanguage();
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  const formatKST = (utcStr: string | undefined): string => {
    if (!utcStr) return '-';
    try {
      const date = new Date(utcStr);
      if (isNaN(date.getTime())) return '-';
      const kstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);
      const year = kstDate.getUTCFullYear();
      const mon = String(kstDate.getUTCMonth() + 1).padStart(2, '0');
      const day = String(kstDate.getUTCDate()).padStart(2, '0');
      const hour = String(kstDate.getUTCHours()).padStart(2, '0');
      const min = String(kstDate.getUTCMinutes()).padStart(2, '0');
      return `${year}.${mon}.${day} ${hour}:${min}`;
    } catch {
      return '-';
    }
  };

  const selectedOrder = selectedOrderId !== null
    ? orders.find((o) => o.id === selectedOrderId) ?? null
    : null;

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif', background: '#f9f9f9', maxWidth: '800px', margin: '0 auto', minHeight: '100vh' }}>
      <div style={{ borderBottom: '2px solid #333', paddingBottom: '15px', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>{t.myOrders}</h2>
        <p style={{ margin: '8px 0 0', color: '#666', fontSize: '14px' }}>{userName}</p>
      </div>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999', fontSize: '15px' }}>
          {t.noOrders}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {orders.map((order) => {
            const parts = (order.order_id || '').split('|').map((s) => s.trim());
            const platform = parts[0] || '-';
            const orderId = parts[2] || '-';
            const productType = parts[3] || '-';
            const isPending = (order.status || 'pending') === 'pending';

            return (
              <div
                key={order.id}
                onClick={() => setSelectedOrderId(order.id)}
                style={{
                  background: '#fff',
                  borderRadius: '8px',
                  padding: '16px 20px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  cursor: 'pointer',
                  transition: 'box-shadow 0.15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)')}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)')}
              >
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                    {productType}
                  </div>
                  <div style={{ fontSize: '12px', color: '#888' }}>
                    {platform}{orderId !== '-' ? ` \u00b7 ${orderId}` : ''}
                  </div>
                  <div style={{ fontSize: '12px', color: '#aaa', marginTop: '2px' }}>
                    {formatKST(order.created_at)}
                  </div>
                </div>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  background: isPending ? '#fff4e5' : '#e6fffa',
                  color: isPending ? '#d97706' : '#059669',
                  whiteSpace: 'nowrap',
                }}>
                  {isPending ? t.statusPending : t.statusCompleted}
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link
          href="/"
          style={{
            display: 'inline-block',
            padding: '10px 24px',
            background: '#333',
            color: '#fff',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          {t.btnOk}
        </Link>
      </div>

      {/* Image detail modal */}
      {selectedOrder && (
        <div
          onClick={() => setSelectedOrderId(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: '12px',
              padding: '20px',
              maxHeight: '90vh',
              overflow: 'auto',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setSelectedOrderId(null)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'none',
                border: 'none',
                fontSize: '22px',
                cursor: 'pointer',
                color: '#666',
                lineHeight: 1,
                padding: '4px 8px',
              }}
            >
              &times;
            </button>

            <div style={{ marginBottom: '16px' }}>
              {(() => {
                const parts = (selectedOrder.order_id || '').split('|').map((s) => s.trim());
                const platform = parts[0] || '-';
                const orderName = parts[1] || '-';
                const orderId = parts[2] || '-';
                const productType = parts[3] || '-';
                return (
                  <>
                    <h3 style={{ margin: '0 0 8px', fontSize: '16px' }}>{productType}</h3>
                    <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>
                      <div>{t.platform}: {platform}</div>
                      <div>{t.name}: {orderName}</div>
                      {orderId !== '-' && <div>{t.orderNo}: {orderId}</div>}
                      <div>{t.orderDate}: {formatKST(selectedOrder.created_at)}</div>
                      <div>{t.orderStatus}: {selectedOrder.status === 'pending' ? t.statusPending : t.statusCompleted}</div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/api/mypage/image?id=${selectedOrder.id}`}
              alt="Order image"
              style={{
                display: 'block',
                maxHeight: '60vh',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
