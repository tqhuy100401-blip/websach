import { useState } from 'react';
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
import { useSearchParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email') || '';
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || password.length < 6) {
      toast.error('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    if (password !== confirm) {
      toast.error('Mật khẩu xác nhận không khớp');
      return;
    }
    setLoading(true);
    try {
      await axiosClient.post('/auth/reset-password', { email, token, password });
      setSuccess(true);
      toast.success('Đặt lại mật khẩu thành công!');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra!');
    } finally {
      setLoading(false);
    }
  };

  if (!email || !token) {
    return <div style={{maxWidth:400,margin:'40px auto',padding:24,background:'#fff',borderRadius:8,boxShadow:'0 2px 8px #eee',color:'red'}}>Liên kết không hợp lệ hoặc đã hết hạn.</div>;
  }

  return (
    <div className="reset-password-page" style={{maxWidth:400,margin:'40px auto',padding:24,background:'#fff',borderRadius:8,boxShadow:'0 2px 8px #eee'}}>
      <h2>Đặt lại mật khẩu</h2>
      {success ? (
        <p style={{color:'#2196F3'}}>Đặt lại mật khẩu thành công! Đang chuyển về trang đăng nhập...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom:16,position:'relative'}}>
            <label htmlFor="password">Mật khẩu mới</label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
              style={{width:'100%',padding:10,paddingRight:38,borderRadius:6,border:'1px solid #ccc',marginTop:6}}
              disabled={loading}
            />
            <span
              onClick={() => setShowPassword(v => !v)}
              style={{position:'absolute',right:12,top:38,cursor:'pointer',userSelect:'none',color:'#888'}}
              title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </span>
          </div>
          <div style={{marginBottom:16,position:'relative'}}>
            <label htmlFor="confirm">Xác nhận mật khẩu</label>
            <input
              id="confirm"
              type={showConfirm ? "text" : "password"}
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
              minLength={6}
              style={{width:'100%',padding:10,paddingRight:38,borderRadius:6,border:'1px solid #ccc',marginTop:6}}
              disabled={loading}
            />
            <span
              onClick={() => setShowConfirm(v => !v)}
              style={{position:'absolute',right:12,top:38,cursor:'pointer',userSelect:'none',color:'#888'}}
              title={showConfirm ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showConfirm ? '👁️' : '👁️‍🗨️'}
            </span>
          </div>
          <button type="submit" style={{width:'100%',padding:12,background:'#2196F3',color:'#fff',border:'none',borderRadius:6,fontWeight:600}} disabled={loading}>
            {loading ? 'Đang đặt lại...' : 'Đặt lại mật khẩu'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
