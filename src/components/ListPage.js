import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ListPage() {
    const API_URL = "https://6917828421a96359486d23ae.mockapi.io/api/v1/students";
    const [dataList, setDataList] = useState([]);

    const fetchList = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setDataList(data);
                }
            })
            .catch(error => console.error("데이터 로드 실패:", error));
    };

    useEffect(() => {
        fetchList();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm(`${id}번 데이터를 정말로 삭제하시겠습니까?`)) {
            try {
                await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE',
                });
                fetchList();
            } catch (error) {
                console.error("삭제 실패:", error);
            }
        }
    };

    return (
        <div className="container p-4">
            <h2 className="mb-4">학생 데이터 목록 (List Page)</h2>
            
            <Link to="/create" className="btn btn-success mb-3">
                ➕ 새 학생 추가
            </Link>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Student ID</th>
                        <th>Major</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {dataList.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td> 
                            <td>{item.age}</td> 
                            <td>{item.studentId}</td>
                            <td>{item.major}</td>
                            
                            <td>
                                <Link to={`/update/${item.id}`} className="btn btn-sm btn-warning me-2">
                                    수정
                                </Link>
                                <button 
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    삭제
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {dataList.length === 0 && <div className="alert alert-info">데이터가 없습니다.</div>}
        </div>
    );
}

export default ListPage;