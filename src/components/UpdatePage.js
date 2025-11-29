import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';

function UpdatePage() {
    const { id } = useParams();
    const API_URL = "https://6917828421a96359486d23ae.mockapi.io/api/v1/students";

    const [item, setItem] = useState({});
    const [editCount, setEditCount] = useState(0);

    const nameRef = useRef(null); 

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
            .then(res => res.json())
            .then(data => setItem(data))
            .catch(error => console.error("데이터 로드 실패:", error));
    }, [id]);

    const handleFieldChange = async (e) => {
        const { name, value } = e.target;
        
        setItem(prev => ({ ...prev, [name]: value }));
        setEditCount(prev => prev + 1); 

        const updatedItem = { ...item, [name]: value }; 

        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedItem) 
            });
            console.log(`${name} 필드 즉각 업데이트 성공.`);
        } catch (error) {
            console.error("PUT 업데이트 실패:", error);
        }
    };
    
    const handleValidationCheck = () => {
        if (item.name.trim() === '') {
            alert("이름은 비어있을 수 없습니다.");
            nameRef.current.focus();
        }
    };

    if (!item.id) {
        return <div>로딩 중...</div>;
    }

    return (
        <div className="container p-4 border rounded shadow">
            <h2>학생 데이터 수정 (ID: {id})</h2>
            <p className="alert alert-warning">
                총 수정 횟수: {editCount}회
            </p>
            
            <div className="form-group mb-3">
                <label>이름</label>
                <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={item.name || ''}
                    onChange={handleFieldChange} 
                    onBlur={handleValidationCheck}
                    ref={nameRef}
                />
            </div>
            
            <div className="form-group mb-3">
                <label>나이</label>
                <input
                    type="number"
                    name="age"
                    className="form-control"
                    value={item.age || ''}
                    onChange={handleFieldChange} 
                />
            </div>

             <div className="form-group mb-3">
                <label>학번 (Student ID)</label>
                <input
                    type="text"
                    name="studentId"
                    className="form-control"
                    value={item.studentId || ''}
                    onChange={handleFieldChange} 
                />
            </div>
            
            <div className="form-group mb-3">
                <label>학과 (Major)</label>
                <input
                    type="text"
                    name="major"
                    className="form-control"
                    value={item.major || ''}
                    onChange={handleFieldChange} 
                />
            </div>
            
            <Link to="/list" className="btn btn-secondary">목록으로 돌아가기</Link>
        </div>
    );
}

export default UpdatePage;