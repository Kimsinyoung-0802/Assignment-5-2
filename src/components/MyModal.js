import React, { useState, useEffect } from 'react';

const MyModal = ({ show, onClose, onSave, data }) => {
  const [formData, setFormData] = useState({
    name: '', studentId: '', major: '', age: ''
  });

  useEffect(() => {
    if (data) {
      setFormData(data);
    } else {
      setFormData({ name: '', studentId: '', major: '', age: '' });
    }
  }, [data, show]); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.studentId.trim() || !formData.major.trim() || !formData.age) {
        alert("모든 필수 항목 (이름, 학번, 전공, 나이)을 입력해주세요.");
        return;
    }
    onSave(formData);
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{data ? '데이터 수정 (Edit)' : '데이터 추가 (Add)'}</h5>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Student ID</label>
                <input type="text" className="form-control" name="studentId" value={formData.studentId} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Major</label>
                <input type="text" className="form-control" name="major" value={formData.major} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input type="number" className="form-control" name="age" value={formData.age} onChange={handleChange} required />
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>닫기</button>
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>저장하기</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyModal;