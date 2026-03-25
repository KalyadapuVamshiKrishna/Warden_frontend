import { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AlertTriangle, Unlock, XCircle } from 'lucide-react';

export default function UnlockScreen() {
    const { token } = useParams();
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleUnlock = async () => {
        setStatus('loading');
        try {
            // Point this to your Node.js backend URL
            const response = await axios.get(`${process.env.BACKEND_URL}/${token}`);
            if (response.data.success) {
                setStatus('success');
            }
        } catch (error) {
            setStatus('error');
            setErrorMessage(error.response?.data?.error || "Failed to connect to Central Command.");
        }
    };

    // --- STYLES (Inline for rapid MVP development) ---
    const containerStyle = {
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#ffffff', fontFamily: 'system-ui, sans-serif',
        padding: '20px', textAlign: 'center'
    };

    const redButtonStyle = {
        backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '12px',
        padding: '20px 40px', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer',
        boxShadow: '0 10px 25px rgba(220, 38, 38, 0.5)', display: 'flex', alignItems: 'center', gap: '10px',
        width: '100%', maxWidth: '400px', justifyContent: 'center', transition: 'transform 0.1s'
    };

    // --- RENDER STATES ---
    if (status === 'success') {
        return (
            <div style={containerStyle}>
                <Unlock size={80} color="#22c55e" style={{ marginBottom: '20px' }} />
                <h1 style={{ color: '#22c55e', fontSize: '2.5rem', margin: '0 0 10px 0' }}>SYSTEM UNLOCKED</h1>
                <p style={{ fontSize: '1.2rem', color: '#a3a3a3' }}>Vamshi's devices have been released.</p>
                <p style={{ marginTop: '30px', color: '#525252' }}>You may now close this window.</p>
            </div>
        );
    }

    if (status === 'error') {
        return (
            <div style={containerStyle}>
                <XCircle size={80} color="#ef4444" style={{ marginBottom: '20px' }} />
                <h1 style={{ color: '#ef4444', fontSize: '2.5rem', margin: '0 0 10px 0' }}>UNLOCK FAILED</h1>
                <p style={{ fontSize: '1.2rem', color: '#a3a3a3' }}>{errorMessage}</p>
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <AlertTriangle size={60} color="#f59e0b" style={{ marginBottom: '20px' }} />
            <h1 style={{ fontSize: '2rem', margin: '0 0 10px 0' }}>EMERGENCY OVERRIDE</h1>
            <p style={{ fontSize: '1.1rem', color: '#a3a3a3', maxWidth: '400px', marginBottom: '40px' }}>
                You have been authorized to disable The Warden. Press the button below to instantly unlock Vamshi's devices.
            </p>

            <button 
                style={redButtonStyle} 
                onClick={handleUnlock}
                disabled={status === 'loading'}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <Unlock size={28} />
                {status === 'loading' ? 'EXECUTING...' : 'AUTHORIZE UNLOCK'}
            </button>
        </div>
    );
}