import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function CreatePage() {
    const navigate = useNavigate();
    const API_URL = "https://6917828421a96359486d23ae.mockapi.io/api/v1/students";
    
    const [newItem, setNewItem] = useState({ 
        name: '', 
        age: '', 
        studentId: '', 
        major: '' 
    });
    
    const nameRef = useRef(null); 
    const ageRef = useRef(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewItem(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newItem.name.trim() === '') {
            alert("이름은 필수 입력 항목입니다.");
            nameRef.current.focus();
            return;
        }
        if (newItem.age.trim() === '') {
            alert("나이는 필수 입력 항목입니다.");
            ageRef.current.focus();
            return;
        }

        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newItem)
            });
            alert('데이터가 성공적으로 생성되었습니다!');
            navigate('/list');
        } catch (error) {
            console.error("POST 실패:", error);
            alert("데이터 저장에 실패했습니다.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
            <h3>새 학생 데이터 생성 (Create)</h3>
            
            <div className="form-group mb-3">
                <label>이름*</label>
                <input 
                    type="text" name="name" className="form-control"
                    value={newItem.name} onChange={handleInputChange}
                    ref={nameRef}
                />
            </div>
            <div className="form-group mb-3">
                <label>나이*</label>
                <input 
                    type="number" name="age" className="form-control"
                    value={newItem.age} onChange={handleInputChange}
                    ref={ageRef}
                />
            </div>
            <div className="form-group mb-3">
                <label>학번 (Student ID)</label>
                <input 
                    type="text" name="studentId" className="form-control"
                    value={newItem.studentId} onChange={handleInputChange}
                />
            </div>
            <div className="form-group mb-3">
                <label>학과 (Major)</label>
                <input 
                    type="text" name="major" className="form-control"
                    value={newItem.major} onChange={handleInputChange}
                />
            </div>
            
            <button type="submit" className="btn btn-primary">저장</button>
            <Link to="/list" className="btn btn-secondary ms-2">목록으로</Link>
        </form>
    );
}

export default CreatePage;