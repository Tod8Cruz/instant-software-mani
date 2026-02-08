'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Order } from '@/types/order';

interface AdminDashboardProps {
  initialOrders: Order[];
}

export function AdminDashboard({ initialOrders }: AdminDashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [currentTab, setCurrentTab] = useState<'pending' | 'completed'>('pending');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const platformMap: Record<string, string> = {
    own_mall: '자사몰',
    ably: '에이블리',
    idus: '아이디어스',
    naver: '네이버',
    coupang: '쿠팡',
  };

  // Format UTC time to KST
  const formatKST = (utcStr: string | undefined): string => {
    if (!utcStr) return '-';
    try {
      const date = new Date(utcStr.replace(' ', 'T') + 'Z');
      const kstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);
      const mon = String(kstDate.getUTCMonth() + 1).padStart(2, '0');
      const day = String(kstDate.getUTCDate()).padStart(2, '0');
      const hour = String(kstDate.getUTCHours()).padStart(2, '0');
      const min = String(kstDate.getUTCMinutes()).padStart(2, '0');
      return `${mon}-${day} ${hour}:${min}`;
    } catch {
      return '-';
    }
  };

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const status = order.status || 'pending';
    if (currentTab !== status) return false;

    const parts = (order.order_id || '').split('|').map((s) => s.trim());
    let rawPlatform = parts[0] || '';
    let korPlatform = platformMap[rawPlatform] || rawPlatform;
    const pName = parts[1] || '';
    const pOrd = parts[2] || '';

    if (platformFilter !== 'all' && !korPlatform.includes(platformFilter)) {
      return false;
    }

    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      if (
        !pName.toLowerCase().includes(keyword) &&
        !pOrd.toLowerCase().includes(keyword)
      ) {
        return false;
      }
    }

    return true;
  });

  const counts = {
    pending: orders.filter((o) => (o.status || 'pending') === 'pending').length,
    completed: orders.filter((o) => o.status === 'completed').length,
  };

  // Toggle selection
  const toggleSelection = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredOrders.map((o) => o.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Delete selected
  const deleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert('삭제할 항목을 선택해주세요.');
      return;
    }

    if (
      !confirm(
        `선택한 ${selectedIds.length}개의 주문을 영구 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.`
      )
    ) {
      return;
    }

    try {
      const res = await fetch('/api/admin/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds }),
      });

      const result = await res.json();
      if (result.ok) {
        setOrders((prev) => prev.filter((o) => !selectedIds.includes(o.id)));
        setSelectedIds([]);
      } else {
        alert('오류: ' + result.error);
      }
    } catch (e) {
      alert('네트워크 오류');
    }
  };

  // Toggle status
  const toggleStatus = async (id: number, newStatus: 'pending' | 'completed') => {
    if (
      !confirm(
        newStatus === 'completed'
          ? '제작 완료 처리하시겠습니까?'
          : '대기 목록으로 복구하시겠습니까?'
      )
    ) {
      return;
    }

    try {
      const res = await fetch('/api/admin/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });

      const result = await res.json();
      if (result.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
        );
      } else {
        alert('오류: ' + result.error);
      }
    } catch (e) {
      alert('네트워크 오류');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif', background: '#f9f9f9', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #333', paddingBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
        <h2 style={{ margin: 0 }}>주문 관리</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link href="/admin/products" style={{ fontSize: '13px', color: '#fff', textDecoration: 'none', padding: '6px 12px', borderRadius: '4px', background: '#7c3aed', fontWeight: 600 }}>
            상품 관리
          </Link>
          <a href="/admin/logout" style={{ fontSize: '13px', color: '#666', textDecoration: 'none', border: '1px solid #ddd', padding: '6px 12px', borderRadius: '4px', background: '#fff' }}>
            로그아웃
          </a>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button onClick={deleteSelected} style={{ padding: '8px 16px', fontSize: '13px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>
          선택 삭제
        </button>
        <select value={platformFilter} onChange={(e) => setPlatformFilter(e.target.value)} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}>
          <option value="all">모든 플랫폼</option>
          <option value="자사몰">자사몰</option>
          <option value="에이블리">에이블리</option>
          <option value="아이디어스">아이디어스</option>
          <option value="네이버">네이버</option>
        </select>
        <input
          type="text"
          placeholder="이름 또는 주문번호 검색"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          style={{ width: '200px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '5px', marginBottom: '10px' }}>
        <div
          onClick={() => setCurrentTab('pending')}
          style={{ padding: '8px 16px', background: currentTab === 'pending' ? '#333' : '#eee', borderRadius: '4px 4px 0 0', cursor: 'pointer', fontWeight: 600, color: currentTab === 'pending' ? '#fff' : '#555' }}
        >
          제작 대기 ({counts.pending})
        </div>
        <div
          onClick={() => setCurrentTab('completed')}
          style={{ padding: '8px 16px', background: currentTab === 'completed' ? '#333' : '#eee', borderRadius: '4px 4px 0 0', cursor: 'pointer', fontWeight: 600, color: currentTab === 'completed' ? '#fff' : '#555' }}
        >
          제작 완료 ({counts.completed})
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', fontSize: '14px' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'center', background: '#f1f1f1', fontWeight: 600, color: '#333', width: '30px' }}>
              <input
                type="checkbox"
                checked={selectedIds.length === filteredOrders.length && filteredOrders.length > 0}
                onChange={(e) => toggleAll(e.target.checked)}
              />
            </th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>접수시간</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>상태</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>플랫폼</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>주문자명</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>주문번호</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>상품타입</th>
            <th style={{ borderBottom: '1px solid #eee', padding: '12px 10px', textAlign: 'left', background: '#f1f1f1', fontWeight: 600, color: '#333' }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                데이터가 없습니다.
              </td>
            </tr>
          ) : (
            filteredOrders.map((order) => {
              const parts = (order.order_id || '').split('|').map((s) => s.trim());
              const displayPlatform = platformMap[parts[0]] || parts[0];
              const isPending = (order.status || 'pending') === 'pending';

              return (
                <tr key={order.id}>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 5px', textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(order.id)}
                      onChange={() => toggleSelection(order.id)}
                    />
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    {formatKST(order.created_at)}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    <span style={{ display: 'inline-block', padding: '4px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', background: isPending ? '#fff4e5' : '#e6fffa', color: isPending ? '#d97706' : '#059669' }}>
                      {isPending ? '대기중' : '완료됨'}
                    </span>
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    {displayPlatform}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    <strong>{parts[1] || '-'}</strong>
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    {parts[2] || order.order_id}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    <span style={{ fontSize: '12px', color: '#555' }}>
                      {parts[3] || '-'}
                    </span>
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '12px 10px' }}>
                    <a
                      href={`/api/admin/download?key=${encodeURIComponent(order.r2_key || '')}&filename=${encodeURIComponent(`${formatKST(order.created_at).replace(/[:\s]/g, '_')}_${parts[1]}_${parts[2]}.png`)}`}
                      suppressHydrationWarning
                      style={{ padding: '5px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, marginRight: '5px', background: '#0070f3', color: '#fff', textDecoration: 'none', display: 'inline-block' }}
                    >
                      다운
                    </a>
                    <button
                      onClick={() =>
                        toggleStatus(order.id, isPending ? 'completed' : 'pending')
                      }
                      style={{ padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 600, background: isPending ? '#222' : '#888', color: '#fff' }}
                    >
                      {isPending ? '제작 완료' : '복구'}
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
