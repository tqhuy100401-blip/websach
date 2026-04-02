import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosClient from "../api/axiosClient";

const UserProfile = () => {
  // State
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [pwdOld, setPwdOld] = useState("");
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loadingPwd, setLoadingPwd] = useState(false);

  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", avatar: "", phone: "" });
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/users/profile");
      setUser(res.data.user);
      setForm({
        name: res.data.user.name || "",
        email: res.data.user.email || "",
        avatar: res.data.user.avatar || "",
        phone: res.data.user.phone || ""
      });
    } catch (err) {
      setMessage("Không thể tải thông tin người dùng");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!pwdOld || !pwdNew || !pwdConfirm) {
      toast.error("Vui lòng nhập đủ thông tin");
      return;
    }
    if (pwdNew !== pwdConfirm) {
      toast.error("Mật khẩu xác nhận không khớp");
      return;
    }
    setLoadingPwd(true);
    try {
      await axiosClient.post("/users/change-password", { oldPassword: pwdOld, newPassword: pwdNew });
      toast.success("Đổi mật khẩu thành công!");
      setShowChangePwd(false);
      setPwdOld(""); setPwdNew(""); setPwdConfirm("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Đổi mật khẩu thất bại");
    } finally {
      setLoadingPwd(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar" && files && files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((prev) => ({ ...prev, avatar: ev.target.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const submitData = { ...form };
      if (!form.avatar && user && user.avatar) {
        submitData.avatar = user.avatar;
      }
      const res = await axiosClient.put("/users/profile", submitData);
      setUser(res.data.user);
      setForm({
        name: res.data.user.name || "",
        email: res.data.user.email || "",
        avatar: res.data.user.avatar || "",
        phone: res.data.user.phone || ""
      });
      setEditMode(false);
      setMessage("Cập nhật thành công!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Lỗi khi cập nhật");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !user) return <div>Đang tải...</div>;

  return (
    <div className="user-profile-card" style={{
      maxWidth: 480,
      margin: "40px auto",
      background: "#fff",
      borderRadius: 18,
      boxShadow: "0 4px 32px #0002",
      padding: 36,
      textAlign: "center"
    }}>
      <h2 style={{fontWeight: 800, fontSize: 28, marginBottom: 24, color: '#222'}}>Thông tin cá nhân</h2>
      {user && !editMode && (
        <>
          <div style={{marginBottom: 20}}>
            <img src={user.avatar || "/avatar-default.png"} alt="avatar" style={{width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: '4px solid #e2e8f0', background: '#f7fafc'}} />
          </div>
          <div style={{textAlign: 'left', margin: '0 auto', maxWidth: 320}}>
            <div style={{marginBottom: 10}}><b>Họ tên:</b> <span style={{color:'#333'}}>{user.name}</span></div>
            <div style={{marginBottom: 10}}><b>Email:</b> <span style={{color:'#333'}}>{user.email}</span></div>
            <div style={{marginBottom: 10}}><b>Số điện thoại:</b> <span style={{color:'#333'}}>{user.phone}</span></div>
          </div>
          <div style={{display:'flex',gap:16,justifyContent:'center',marginTop:28}}>
            <button onClick={() => setEditMode(true)} style={{padding: '10px 32px', background: 'linear-gradient(135deg,#667eea,#764ba2)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #667eea22'}}>Chỉnh sửa</button>
            <button onClick={() => setShowChangePwd(v=>!v)} style={{padding: '10px 32px', background: '#2196F3', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #2196F322'}}>Đổi mật khẩu</button>
          </div>
          {showChangePwd && (
            <form onSubmit={handleChangePassword} style={{marginTop:24,background:'#f8fafc',padding:24,borderRadius:12,boxShadow:'0 2px 8px #2196F311',maxWidth:340,marginLeft:'auto',marginRight:'auto'}}>
              <h4 style={{marginBottom:18}}>Đổi mật khẩu</h4>
              <div style={{marginBottom:16,position:'relative'}}>
                <label>Mật khẩu cũ</label>
                <input type={showOld?"text":"password"} value={pwdOld} onChange={e=>setPwdOld(e.target.value)} required minLength={6} style={{width:'100%',padding:10,paddingRight:38,borderRadius:6,border:'1px solid #ccc',marginTop:6}} disabled={loadingPwd}/>
                <span onClick={()=>setShowOld(v=>!v)} style={{position:'absolute',right:12,top:38,cursor:'pointer',userSelect:'none',color:'#888'}} title={showOld?'Ẩn mật khẩu':'Hiện mật khẩu'}>{showOld?'👁️':'👁️‍🗨️'}</span>
              </div>
              <div style={{marginBottom:16,position:'relative'}}>
                <label>Mật khẩu mới</label>
                <input type={showNew?"text":"password"} value={pwdNew} onChange={e=>setPwdNew(e.target.value)} required minLength={6} style={{width:'100%',padding:10,paddingRight:38,borderRadius:6,border:'1px solid #ccc',marginTop:6}} disabled={loadingPwd}/>
                <span onClick={()=>setShowNew(v=>!v)} style={{position:'absolute',right:12,top:38,cursor:'pointer',userSelect:'none',color:'#888'}} title={showNew?'Ẩn mật khẩu':'Hiện mật khẩu'}>{showNew?'👁️':'👁️‍🗨️'}</span>
              </div>
              <div style={{marginBottom:20,position:'relative'}}>
                <label>Xác nhận mật khẩu mới</label>
                <input type={showConfirm?"text":"password"} value={pwdConfirm} onChange={e=>setPwdConfirm(e.target.value)} required minLength={6} style={{width:'100%',padding:10,paddingRight:38,borderRadius:6,border:'1px solid #ccc',marginTop:6}} disabled={loadingPwd}/>
                <span onClick={()=>setShowConfirm(v=>!v)} style={{position:'absolute',right:12,top:38,cursor:'pointer',userSelect:'none',color:'#888'}} title={showConfirm?'Ẩn mật khẩu':'Hiện mật khẩu'}>{showConfirm?'👁️':'👁️‍🗨️'}</span>
              </div>
              <div style={{display:'flex',gap:12,justifyContent:'center'}}>
                <button type="button" onClick={()=>setShowChangePwd(false)} style={{padding:'8px 20px',borderRadius:8,border:'1px solid #e2e8f0',background:'#fff',color:'#333',fontWeight:600,cursor:'pointer'}}>Hủy</button>
                <button type="submit" style={{padding:'8px 20px',borderRadius:8,background:'#2196F3',color:'#fff',border:'none',fontWeight:700,cursor:'pointer'}} disabled={loadingPwd}>{loadingPwd?'Đang đổi...':'Đổi mật khẩu'}</button>
              </div>
            </form>
          )}
        </>
      )}
      {user && editMode && (
        <form onSubmit={handleSubmit} style={{textAlign: 'left', maxWidth: 320, margin: '0 auto'}}>
          <div style={{textAlign: "center", marginBottom: 20}}>
            <img src={form.avatar || "/avatar-default.png"} alt="avatar" style={{width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: '4px solid #e2e8f0', background: '#f7fafc'}} />
          </div>
          <div style={{marginBottom: 16}}>
            <label style={{fontWeight: 600}}>Họ tên</label>
            <input name="name" value={form.name} onChange={handleChange} required style={{width: "100%", borderRadius: 8, border: '1px solid #e2e8f0', padding: 10, marginTop: 4}} />
          </div>
          <div style={{marginBottom: 16}}>
            <label style={{fontWeight: 600}}>Email</label>
            <input name="email" value={form.email} onChange={handleChange} required style={{width: "100%", borderRadius: 8, border: '1px solid #e2e8f0', padding: 10, marginTop: 4}} />
          </div>
          <div style={{marginBottom: 16}}>
            <label style={{fontWeight: 600}}>Avatar (URL hoặc upload)</label>
            <input name="avatar" value={form.avatar} onChange={handleChange} style={{width: "100%", borderRadius: 8, border: '1px solid #e2e8f0', padding: 10, marginTop: 4, marginBottom: 8}} placeholder="Dán link ảnh hoặc upload" />
            <input type="file" accept="image/*" name="avatar" onChange={handleChange} style={{width: "100%"}} />
          </div>
          <div style={{marginBottom: 24}}>
            <label style={{fontWeight: 600}}>Số điện thoại</label>
            <input name="phone" value={form.phone} onChange={handleChange} required pattern="[0-9]{10,11}" style={{width: "100%", borderRadius: 8, border: '1px solid #e2e8f0', padding: 10, marginTop: 4}} />
          </div>
          <div style={{display: "flex", gap: 16, justifyContent: 'center'}}>
            <button type="button" onClick={() => setEditMode(false)} style={{padding: '10px 24px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#fff', color: '#333', fontWeight: 600, cursor: 'pointer'}}>Hủy</button>
            <button type="submit" style={{padding: '10px 24px', borderRadius: 8, background: 'linear-gradient(135deg,#667eea,#764ba2)', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer'}}>Lưu</button>
          </div>
        </form>
      )}
      {message && <div style={{marginTop: 20, color: message.includes('thành công') ? '#059669' : '#d00', fontWeight: 600}}>{message}</div>}
    </div>
  );
};

export default UserProfile;