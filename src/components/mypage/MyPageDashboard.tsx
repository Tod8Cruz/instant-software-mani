'use client';

import Link from 'next/link';
import { Order } from '@/types/order';
import { useLanguage } from '../providers/LanguageProvider';

interface MyPageDashboardProps {
  orders: Order[];
  userName: string;
}

export function MyPageDashboard({ orders, userName }: MyPageDashboardProps) {
  const { t } = useLanguage();

  const formatKST = (utcStr: string | undefined): string => {
    if (!utcStr) return '-';
    try {
      const date = new Date(utcStr.replace(' ', 'T') + 'Z');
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
            const orderName = parts[1] || '-';
            const orderId = parts[2] || '-';
            const productType = parts[3] || '-';
            const isPending = (order.status || 'pending') === 'pending';

            return (
              <div
                key={order.id}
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
                }}
              >
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                    {productType}
                  </div>
                  <div style={{ fontSize: '12px', color: '#888' }}>
                    {platform} &middot; {orderId}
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
    </div>
  );
}
