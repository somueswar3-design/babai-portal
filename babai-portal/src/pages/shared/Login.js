import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Alert } from '../../components/ui';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone]   = useState('9999999999');
  const [otp, setOtp]       = useState('1234');
  const [step, setStep]     = useState(1); // 1=phone, 2=otp
  const [role, setRole]     = useState('admin');
  const [error, setError]   = useState('');

  const handleSendOtp = () => {
    if (!phone || phone.length < 10) { setError('Enter valid 10-digit phone'); return; }
    setError('');
    setStep(2);
  };

  const handleVerify = async () => {
    if (!otp) { setError('Enter OTP'); return; }
    setError('');
    try {
      // Switch mock phone based on role
      const mockPhone = role === 'vendor' ? '9876543210' : '9999999999';
      const user = await login(mockPhone, otp);
      navigate(user.role === 'Vendor' ? '/vendor/dashboard' : '/admin/dashboard');
    } catch (e) {
      setError('Invalid OTP. Use 1234 for demo.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F4F5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '0.5px solid #E5E7F0', padding: 32, width: 380 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 52, height: 52, background: '#E8420A', borderRadius: 14, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ti ti-building-store" style={{ color: '#fff', fontSize: 26 }} aria-hidden="true" />
          </div>
          <h1 style={{ fontSize: 20, fontWeight: 500, color: '#1A1A2E', margin: '0 0 4px' }}>Babai Bazaar</h1>
          <p style={{ fontSize: 13, color: '#9090A8', margin: 0 }}>Admin & Vendor Portal</p>
        </div>

        {/* Role selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
          {['admin', 'vendor'].map(r => (
            <button key={r} onClick={() => setRole(r)} style={{
              padding: '8px 0', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, fontWeight: 500,
              border: `0.5px solid ${role === r ? '#E8420A' : '#E5E7F0'}`,
              background: role === r ? '#FFF0EB' : '#F8F9FD',
              color: role === r ? '#C2340A' : '#4A4A68', cursor: 'pointer',
            }}>
              <i className={`ti ${r === 'admin' ? 'ti-shield' : 'ti-building-store'}`} style={{ marginRight: 6 }} aria-hidden="true" />
              {r === 'admin' ? 'Admin' : 'Vendor'}
            </button>
          ))}
        </div>

        {error && <Alert type="danger">{error}</Alert>}

        {step === 1 ? (
          <>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 500, color: '#4A4A68', marginBottom: 4 }}>Phone Number</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ padding: '7px 10px', background: '#F8F9FD', border: '0.5px solid #D0D3E8', borderRadius: 8, fontSize: 12, color: '#4A4A68', whiteSpace: 'nowrap' }}>+91</div>
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter phone number"
                  style={{ flex: 1, padding: '7px 10px', fontSize: 12, background: '#F8F9FD', border: '0.5px solid #D0D3E8', borderRadius: 8, outline: 'none', fontFamily: 'inherit', color: '#1A1A2E' }} />
              </div>
            </div>
            <Button onClick={handleSendOtp} variant="primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              Send OTP <i className="ti ti-arrow-right" aria-hidden="true" />
            </Button>
          </>
        ) : (
          <>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <label style={{ fontSize: 11, fontWeight: 500, color: '#4A4A68' }}>Enter OTP</label>
                <button onClick={() => setStep(1)} style={{ fontSize: 11, color: '#E8420A', background: 'none', border: 'none', cursor: 'pointer' }}>Change number</button>
              </div>
              <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="4-digit OTP"
                maxLength={4}
                style={{ width: '100%', padding: '10px 14px', fontSize: 18, letterSpacing: 8, textAlign: 'center', background: '#F8F9FD', border: '0.5px solid #D0D3E8', borderRadius: 8, outline: 'none', fontFamily: 'inherit', color: '#1A1A2E' }} />
              <div style={{ fontSize: 11, color: '#9090A8', marginTop: 6, textAlign: 'center' }}>Demo OTP: <strong>1234</strong></div>
            </div>
            <Button onClick={handleVerify} variant="primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Verifying…' : 'Verify & Sign In'} <i className="ti ti-check" aria-hidden="true" />
            </Button>
          </>
        )}

        <div style={{ marginTop: 20, padding: 12, background: '#F8F9FD', borderRadius: 8, border: '0.5px solid #E5E7F0' }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: '#4A4A68', marginBottom: 6 }}>Demo Credentials</div>
          <div style={{ fontSize: 11, color: '#9090A8', lineHeight: 1.8 }}>
            <div><strong>Admin:</strong> 9999999999 / OTP: 1234</div>
            <div><strong>Vendor:</strong> 9876543210 / OTP: 1234</div>
          </div>
        </div>
      </div>
    </div>
  );
}
