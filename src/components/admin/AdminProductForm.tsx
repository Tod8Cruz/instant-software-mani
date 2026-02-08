'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DbProduct } from '@/types/product';
import type { SlotConfig, Slot } from '@/types/product';

interface AdminProductFormProps {
  mode: 'create' | 'edit';
  product?: DbProduct;
  duplicateFrom?: DbProduct;
}

export function AdminProductForm({ mode, product, duplicateFrom }: AdminProductFormProps) {
  const router = useRouter();
  const source = product || duplicateFrom;

  const [id, setId] = useState(mode === 'edit' ? product?.id || '' : '');
  const [name, setName] = useState(source?.name || '');
  const [nameEn, setNameEn] = useState(source?.name_en || '');
  const [nameJa, setNameJa] = useState(source?.name_ja || '');
  const [image, setImage] = useState(source?.image || '');
  const [width, setWidth] = useState(source?.width || 201);
  const [height, setHeight] = useState(source?.height || 319);
  const [defaultColor, setDefaultColor] = useState(source?.default_color || '#000000');
  const [type, setType] = useState<'repeat' | 'custom'>(source?.type || 'repeat');
  const [sortOrder, setSortOrder] = useState(source?.sort_order || 0);
  const [isActive, setIsActive] = useState(source?.is_active ?? true);

  // Repeat config
  const sourceSlotConfig = source?.slot_config;
  const [slotCount, setSlotCount] = useState(sourceSlotConfig?.count || 4);
  const [slotWidth, setSlotWidth] = useState(sourceSlotConfig?.width || 152);
  const [slotHeight, setSlotHeight] = useState(sourceSlotConfig?.height || 119);
  const [slotDirection, setSlotDirection] = useState<'row' | 'col'>(sourceSlotConfig?.direction || 'col');
  const [slotGap, setSlotGap] = useState(sourceSlotConfig?.manualGap || 10);
  const [slotCentered, setSlotCentered] = useState(sourceSlotConfig?.isCentered ?? true);
  const [slotMarginTop, setSlotMarginTop] = useState(sourceSlotConfig?.marginTop || 0);

  // Custom slots
  const [customSlots, setCustomSlots] = useState<Slot[]>(source?.slots || [{ x: 10, y: 10, w: 80, h: 80 }]);

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Build slot config from form state
  const currentSlotConfig: SlotConfig = {
    count: slotCount,
    width: slotWidth,
    height: slotHeight,
    direction: slotDirection,
    manualGap: slotGap,
    isCentered: slotCentered,
    marginTop: slotMarginTop,
  };

  // Generate preview slots
  const previewSlots = useMemo((): Slot[] => {
    if (type === 'repeat') {
      const cfg = currentSlotConfig;
      const slots: Slot[] = [];
      const startX = Math.round((width - cfg.width) / 2);
      let startY: number;
      if (cfg.isCentered) {
        const totalH = cfg.count * cfg.height + (cfg.count - 1) * cfg.manualGap;
        startY = Math.round((height - totalH) / 2);
      } else {
        startY = Math.round(cfg.marginTop || 0);
      }
      for (let i = 0; i < cfg.count; i++) {
        slots.push({
          x: startX,
          y: Math.round(startY + i * (cfg.height + cfg.manualGap)),
          w: cfg.width,
          h: cfg.height,
        });
      }
      return slots;
    }
    return customSlots;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, width, height, slotCount, slotWidth, slotHeight, slotDirection, slotGap, slotCentered, slotMarginTop, customSlots]);

  const previewScale = Math.min(300 / width, 400 / height, 1);

  // Custom slot helpers
  const addCustomSlot = () => {
    setCustomSlots((prev) => [...prev, { x: 10, y: 10, w: 80, h: 80 }]);
  };
  const removeCustomSlot = (index: number) => {
    setCustomSlots((prev) => prev.filter((_, i) => i !== index));
  };
  const updateCustomSlot = (index: number, field: keyof Slot, value: number) => {
    setCustomSlots((prev) => prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  // Thumbnail upload
  const handleThumbnailUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('productId', id || 'new');

      const res = await fetch('/api/admin/products/upload-thumbnail', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const { url } = await res.json();
        setImage(url);
      } else {
        alert('썸네일 업로드 실패');
      }
    } catch {
      alert('업로드 오류');
    } finally {
      setUploading(false);
    }
  };

  // Save
  const handleSave = async () => {
    if (!id.trim() || !name.trim() || !nameEn.trim() || !nameJa.trim() || !image.trim()) {
      alert('필수 항목을 모두 입력해주세요.');
      return;
    }
    if (!/^[a-z0-9_]+$/.test(id)) {
      alert('ID는 영문 소문자, 숫자, 언더스코어만 사용 가능합니다.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id,
        name,
        name_en: nameEn,
        name_ja: nameJa,
        image,
        width,
        height,
        default_color: defaultColor,
        type,
        slot_config: type === 'repeat' ? currentSlotConfig : null,
        slots: type === 'custom' ? customSlots : null,
        sort_order: sortOrder,
        is_active: isActive,
      };

      const url = mode === 'edit' ? `/api/admin/products/${product!.id}` : '/api/admin/products';
      const method = mode === 'edit' ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/products');
        router.refresh();
      } else {
        const data = await res.json();
        alert('오류: ' + data.error);
      }
    } catch {
      alert('저장 오류');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' } as const;
  const labelStyle = { display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '4px' } as const;
  const sectionStyle = { background: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '16px' } as const;

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif', background: '#f9f9f9', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #333', paddingBottom: '15px' }}>
        <h2 style={{ margin: 0 }}>{mode === 'edit' ? '상품 수정' : duplicateFrom ? '상품 복제' : '새 상품'}</h2>
        <Link href="/admin/products" style={{ fontSize: '13px', color: '#666', textDecoration: 'none', border: '1px solid #ddd', padding: '6px 12px', borderRadius: '4px', background: '#fff' }}>
          목록으로
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px', alignItems: 'start' }}>
        {/* Left: Form */}
        <div>
          {/* Basic info */}
          <div style={sectionStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: '15px' }}>기본 정보</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>ID (slug) *</label>
                <input
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  disabled={mode === 'edit'}
                  placeholder="mini_long_4"
                  style={{ ...inputStyle, background: mode === 'edit' ? '#f5f5f5' : '#fff' }}
                />
              </div>
              <div>
                <label style={labelStyle}>정렬순서</label>
                <input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>이름 (한국어) *</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Name (EN) *</label>
                <input type="text" value={nameEn} onChange={(e) => setNameEn(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>名前 (JA) *</label>
                <input type="text" value={nameJa} onChange={(e) => setNameJa(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>활성 상태</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0' }}>
                  <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                  <span style={{ fontSize: '14px' }}>{isActive ? '활성' : '비활성'}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Frame */}
          <div style={sectionStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: '15px' }}>프레임 설정</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>너비 (px)</label>
                <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>높이 (px)</label>
                <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>기본 색상</label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input type="color" value={defaultColor} onChange={(e) => setDefaultColor(e.target.value)} style={{ width: '40px', height: '36px', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }} />
                  <input type="text" value={defaultColor} onChange={(e) => setDefaultColor(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail */}
          <div style={sectionStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: '15px' }}>썸네일</h3>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              {image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="thumbnail" style={{ width: '60px', height: '60px', objectFit: 'contain', border: '1px solid #eee', borderRadius: '4px', background: '#f9f9f9' }} />
              )}
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>이미지 URL</label>
                <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." style={inputStyle} />
                <div style={{ marginTop: '8px' }}>
                  <label style={{ display: 'inline-block', padding: '6px 12px', background: '#f3f4f6', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}>
                    {uploading ? '업로드 중...' : 'R2에 업로드'}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleThumbnailUpload(file);
                      }}
                      disabled={uploading}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Type selection */}
          <div style={sectionStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: '15px' }}>슬롯 설정</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="radio" name="type" value="repeat" checked={type === 'repeat'} onChange={() => setType('repeat')} />
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Repeat (반복 배치)</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="radio" name="type" value="custom" checked={type === 'custom'} onChange={() => setType('custom')} />
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Custom (수동 배치)</span>
              </label>
            </div>

            {type === 'repeat' ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>사진 개수</label>
                  <input type="number" min={1} max={10} value={slotCount} onChange={(e) => setSlotCount(Number(e.target.value))} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>슬롯 너비</label>
                  <input type="number" value={slotWidth} onChange={(e) => setSlotWidth(Number(e.target.value))} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>슬롯 높이</label>
                  <input type="number" value={slotHeight} onChange={(e) => setSlotHeight(Number(e.target.value))} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>방향</label>
                  <select value={slotDirection} onChange={(e) => setSlotDirection(e.target.value as 'row' | 'col')} style={inputStyle}>
                    <option value="col">세로 (col)</option>
                    <option value="row">가로 (row)</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>간격 (px)</label>
                  <input type="number" value={slotGap} onChange={(e) => setSlotGap(Number(e.target.value))} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>정렬</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', paddingTop: '4px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px' }}>
                      <input type="checkbox" checked={slotCentered} onChange={(e) => setSlotCentered(e.target.checked)} />
                      중앙정렬
                    </label>
                  </div>
                </div>
                {!slotCentered && (
                  <div>
                    <label style={labelStyle}>상단 여백 (px)</label>
                    <input type="number" value={slotMarginTop} onChange={(e) => setSlotMarginTop(Number(e.target.value))} style={inputStyle} />
                  </div>
                )}
              </div>
            ) : (
              <div>
                {customSlots.map((slot, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: '#999', width: '20px' }}>#{i + 1}</span>
                    <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
                      {(['x', 'y', 'w', 'h'] as const).map((field) => (
                        <div key={field} style={{ flex: 1 }}>
                          <label style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase' }}>{field}</label>
                          <input
                            type="number"
                            step="0.5"
                            value={slot[field]}
                            onChange={(e) => updateCustomSlot(i, field, Number(e.target.value))}
                            style={{ ...inputStyle, padding: '4px 6px', fontSize: '12px' }}
                          />
                        </div>
                      ))}
                    </div>
                    <button onClick={() => removeCustomSlot(i)} style={{ padding: '4px 8px', border: 'none', borderRadius: '4px', background: '#fee2e2', color: '#dc2626', cursor: 'pointer', fontSize: '12px' }}>
                      X
                    </button>
                  </div>
                ))}
                <button onClick={addCustomSlot} style={{ padding: '6px 12px', border: '1px dashed #ccc', borderRadius: '4px', background: '#fff', cursor: 'pointer', fontSize: '12px', color: '#666', width: '100%' }}>
                  + 슬롯 추가
                </button>
              </div>
            )}
          </div>

          {/* Save */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{ padding: '10px 24px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600, opacity: saving ? 0.6 : 1 }}
            >
              {saving ? '저장 중...' : mode === 'edit' ? '수정' : '생성'}
            </button>
            <button
              onClick={() => router.push('/admin/products')}
              style={{ padding: '10px 24px', background: '#fff', color: '#333', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}
            >
              취소
            </button>
          </div>
        </div>

        {/* Right: Preview */}
        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={sectionStyle}>
            <h3 style={{ margin: '0 0 12px', fontSize: '14px' }}>미리보기</h3>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: width * previewScale,
                  height: height * previewScale,
                  background: defaultColor,
                  borderRadius: '4px',
                  position: 'relative',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                }}
              >
                {previewSlots.map((slot, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: slot.x * previewScale,
                      top: slot.y * previewScale,
                      width: slot.w * previewScale,
                      height: slot.h * previewScale,
                      background: 'rgba(255,255,255,0.9)',
                      border: '1px solid rgba(0,0,0,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: Math.max(8, 10 * previewScale),
                      color: '#999',
                    }}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '11px', color: '#999' }}>
              {width} x {height}px / {previewSlots.length}컷
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
