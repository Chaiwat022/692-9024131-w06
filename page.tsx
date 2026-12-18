"use client";

import React from 'react';
import Link from 'next/link';
import { LineChart01 } from '@/app/components/line-chart-01';
import { BarChart02 } from '@/app/components/bar-chart-02';
import { LineChart03 } from '@/app/components/line-chart-03';

export default function HomePage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
    border: '1px solid #e2e8f0',
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
        padding: '32px 24px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        color: '#0f172a',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '28px',
            backgroundColor: '#1e293b',
            color: '#ffffff',
            padding: '24px 32px',
            borderRadius: '16px',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.12)',
          }}
        >
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>
              📊 แดชบอร์ดสถิติข้อมูล & บริการมหาวิทยาลัย
            </h1>
            <p style={{ fontSize: '14px', color: '#94a3b8', margin: '6px 0 0' }}>
              งาน w06 • เชื่อมต่อ Next.js API & MySQL (ws_db)
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              href="/requests"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '10px',
                backgroundColor: '#4f46e5',
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              📝 ไปที่หน้ายื่นคำร้องทั่วไป
            </Link>
            <Link
              href="/api/requests"
              target="_blank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                color: '#f8fafc',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 500,
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              🔗 API JSON
            </Link>
          </div>
        </header>

        {/* Charts Grid */}
        <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 16px', color: '#1e293b' }}>
          📈 สรุปข้อมูลกราฟ
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '24px',
          }}
        >
          <div style={cardStyle}>
            <LineChart01 />
          </div>
          <div style={cardStyle}>
            <BarChart02 />
          </div>
          <div style={cardStyle}>
            <LineChart03 />
          </div>
        </div>
      </div>
    </main>
  );
}