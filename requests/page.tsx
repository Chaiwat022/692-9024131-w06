"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface UniversityRequest {
  id: number;
  student_id: string;
  full_name: string;
  faculty: string;
  major: string;
  phone: string;
  subject: string;
  detail: string;
  request_date: string;
  status: string;
  created_at: string;
}

export default function RequestsPage() {
  const [requests, setRequests] = useState<UniversityRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<UniversityRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    student_id: '',
    full_name: '',
    faculty: 'คณะวิทยาการคอมพิวเตอร์และเทคโนโลยีสารสนเทศ',
    major: 'เทคโนโลยีสารสนเทศ',
    phone: '',
    subject: 'ขอใบรับรองสถานภาพนักศึกษา',
    detail: '',
    request_date: '',
  });

  // 1) ดึงรายการคำร้องทั้งหมด (GET /api/requests)
  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/requests');
      const data = await res.json();
      if (Array.isArray(data)) {
        setRequests(data);
      }
    } catch (err) {
      console.error('Failed to fetch requests:', err);
    }
  };

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      request_date: new Date().toISOString().split('T')[0],
    }));
    fetchRequests();
  }, []);

  // 2) ดึงข้อมูลตาม id (GET /api/requests/[id])
  const handleViewDetail = async (id: number) => {
    try {
      const res = await fetch(`/api/requests/${id}`);
      const data = await res.json();
      if (res.ok) {
        setSelectedRequest(data);
      }
    } catch (err) {
      console.error('Failed to fetch detail:', err);
    }
  };

  // 3) บันทึกคำร้องใหม่ (POST /api/requests)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: `บันทึกคำร้องเรียบร้อยแล้ว (เลขที่คำร้อง #${result.id})` });
        setFormData((prev) => ({
          ...prev,
          student_id: '',
          full_name: '',
          phone: '',
          detail: '',
        }));
        fetchRequests();
      } else {
        setMessage({ type: 'error', text: result.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้' });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#f8fafc',
    boxSizing: 'border-box',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#334155',
    marginBottom: '6px',
  };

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
        {/* Header พร้อมปุ่มย้อนกลับหน้าหลัก */}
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                width: 'fit-content',
                padding: '6px 14px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                color: '#f8fafc',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              ← ย้อนกลับหน้าหลัก (กราฟ)
            </Link>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>
                🎓 ระบบยื่นคำร้องทั่วไปของมหาวิทยาลัย
              </h1>
              <p style={{ fontSize: '14px', color: '#94a3b8', margin: '4px 0 0' }}>
                บริการออนไลน์สำหรับนักศึกษา • เชื่อมต่อ Next.js API & MySQL (ws_db)
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              color: '#34d399',
              padding: '8px 16px',
              borderRadius: '999px',
              fontSize: '13px',
              fontWeight: 600,
              border: '1px solid rgba(52, 211, 153, 0.4)',
            }}
          >
            คำร้องทั้งหมด: {requests.length} รายการ
          </div>
        </header>

        {/* Main Content Grid (Form + List) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {/* Left: Form */}
          <section style={cardStyle}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 20px', color: '#0f172a' }}>
              📝 กรอกแบบฟอร์มคำร้องใหม่
            </h2>

            {message && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  marginBottom: '18px',
                  fontSize: '14px',
                  fontWeight: 500,
                  backgroundColor: message.type === 'success' ? '#ecfdf5' : '#fef2f2',
                  color: message.type === 'success' ? '#047857' : '#b91c1c',
                  border: `1px solid ${message.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
                }}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>รหัสนักศึกษา</label>
                  <input
                    required
                    style={inputStyle}
                    placeholder="เช่น 6714421022"
                    value={formData.student_id}
                    onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                  />
                </div>
                <div>
                  <label style={labelStyle}>เบอร์โทรศัพท์</label>
                  <input
                    required
                    style={inputStyle}
                    placeholder="เช่น 0859678524"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>ชื่อ - นามสกุล</label>
                <input
                  required
                  style={inputStyle}
                  placeholder="เช่น ชัยวัฒน์ ไกรนิวร"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>คณะ</label>
                  <input
                    required
                    style={inputStyle}
                    value={formData.faculty}
                    onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                  />
                </div>
                <div>
                  <label style={labelStyle}>สาขาวิชา</label>
                  <input
                    required
                    style={inputStyle}
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>เรื่องที่ร้องขอ</label>
                  <select
                    style={inputStyle}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option>ขอใบรับรองสถานภาพนักศึกษา</option>
                    <option>ขอผ่อนผันค่าธรรมเนียมการศึกษา</option>
                    <option>ขอใบแสดงผลการเรียน (Transcript)</option>
                    <option>ขอลาพักการศึกษา</option>
                    <option>อื่น ๆ</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>วันที่ยื่นคำร้อง</label>
                  <input
                    required
                    type="date"
                    style={inputStyle}
                    value={formData.request_date}
                    onChange={(e) => setFormData({ ...formData, request_date: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>รายละเอียดเพิ่มเติม</label>
                <textarea
                  required
                  rows={3}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  placeholder="ระบุเหตุผลหรือรายละเอียดคำร้อง..."
                  value={formData.detail}
                  onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: '6px',
                  padding: '12px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: loading ? '#94a3b8' : '#4f46e5',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s',
                }}
              >
                {loading ? 'กำลังบันทึกข้อมูล...' : 'ส่งคำร้อง'}
              </button>
            </form>
          </section>

          {/* Right: List of Requests */}
          <section style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                📋 รายการคำร้องล่าสุด
              </h2>
              <button
                onClick={fetchRequests}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  color: '#334155',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                รีเฟรชข้อมูล
              </button>
            </div>

            {requests.length === 0 ? (
              <p style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>ยังไม่มีรายการคำร้อง</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '520px', overflowY: 'auto' }}>
                {requests.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleViewDetail(item.id)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      border: selectedRequest?.id === item.id ? '2px solid #4f46e5' : '1px solid #e2e8f0',
                      backgroundColor: selectedRequest?.id === item.id ? '#eef2ff' : '#f8fafc',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
                      <div>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#4f46e5' }}>
                          #{item.id} • {item.student_id}
                        </span>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '4px 0', color: '#0f172a' }}>
                          {item.subject}
                        </h3>
                        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>
                          {item.full_name} ({item.major})
                        </p>
                      </div>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '11px',
                          fontWeight: 600,
                          backgroundColor: '#fef3c7',
                          color: '#b45309',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Detail Box */}
            {selectedRequest && (
              <div
                style={{
                  marginTop: '20px',
                  padding: '18px',
                  borderRadius: '12px',
                  backgroundColor: '#0f172a',
                  color: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#818cf8' }}>
                    รายละเอียดคำร้อง #{selectedRequest.id} (GET /api/requests/{selectedRequest.id})
                  </h4>
                  <button
                    onClick={() => setSelectedRequest(null)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      fontSize: '16px',
                    }}
                  >
                    ✕
                  </button>
                </div>
                <div style={{ fontSize: '13px', lineHeight: 1.7, color: '#e2e8f0' }}>
                  <div><strong>ชื่อ-นามสกุล:</strong> {selectedRequest.full_name}</div>
                  <div><strong>รหัสนักศึกษา:</strong> {selectedRequest.student_id}</div>
                  <div><strong>คณะ / สาขา:</strong> {selectedRequest.faculty} / {selectedRequest.major}</div>
                  <div><strong>เบอร์โทร:</strong> {selectedRequest.phone}</div>
                  <div><strong>เรื่อง:</strong> {selectedRequest.subject}</div>
                  <div><strong>รายละเอียด:</strong> {selectedRequest.detail}</div>
                  <div><strong>สถานะ:</strong> {selectedRequest.status}</div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}