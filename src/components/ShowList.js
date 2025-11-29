import React, { useState, useEffect } from 'react';
import MyModal from './MyModal';

const ShowList = () => {
  const API_BASE_URL = 'https://6917828421a96359486d23ae.mockapi.io/api/v1';
  const API_RESOURCE = 'students'; 
  const API_URL = `${API_BASE_URL}/${API_RESOURCE}`; 
  
  const [dataList, setDataList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentData, setCurrentData] = useState(null); 

  const fetchData = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setDataList(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []); 

  const handleSave = async (formData) => {
    try {
      const isUpdate = currentData && currentData.id;
      
      await fetch(isUpdate ? `${API_URL}/${currentData.id}` : API_URL, {
          method: isUpdate ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
      });
      
      setShowModal(false); 
      fetchData(); 
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("정말로 이 데이터를 삭제하시겠습니까?")) {
      try {
        await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });
        fetchData(); 
      } catch (error) {
        console.error("Error deleting data:", error);
      }
    }
  };

  const openAddModal = () => {
    setCurrentData(null); 
    setShowModal(true);
  };

  const openEditModal = (data) => {
    setCurrentData(data); 
    setShowModal(true);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">학생 정보 CRUD 서비스 (React Single Page)</h2>
      
      <button className="btn btn-success mb-3" onClick={openAddModal}>
        + 데이터 추가 (Add)
      </button>

      <table className="table table-striped table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Student ID</th>
            <th>Major</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dataList.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.studentId}</td>
              <td>{student.major}</td>
              <td>{student.age}</td>
              <td>
                <button 
                  className="btn btn-primary btn-sm me-2" 
                  onClick={() => openEditModal(student)}
                >
                  수정 (Edit)
                </button>
                <button 
                  className="btn btn-danger btn-sm" 
                  onClick={() => handleDelete(student.id)}
                >
                  삭제 (Delete)
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <MyModal 
        show={showModal} 
        onClose={() => setShowModal(false)} 
        onSave={handleSave} 
        data={currentData} 
      />
    </div>
  );
};

export default ShowList;