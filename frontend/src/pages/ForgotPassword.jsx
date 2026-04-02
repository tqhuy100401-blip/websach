import { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosClient.post('/auth/forgot-password', { email });
      setSent(true);
      toast.success('Đã gửi email đặt lại mật khẩu!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page" style={{maxWidth:400,margin:'40px auto',padding:24,background:'#fff',borderRadius:8,boxShadow:'0 2px 8px #eee'}}>
      <h2>Quên mật khẩu</h2>
      {sent ? (
        <p style={{color:'#2196F3'}}>Vui lòng kiểm tra email để đặt lại mật khẩu.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom:16}}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{width:'100%',padding:10,borderRadius:6,border:'1px solid #ccc',marginTop:6}}
              disabled={loading}
            />
          </div>
          <button type="submit" style={{width:'100%',padding:12,background:'#2196F3',color:'#fff',border:'none',borderRadius:6,fontWeight:600}} disabled={loading}>
            {loading ? 'Đang gửi...' : 'Gửi email đặt lại mật khẩu'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
