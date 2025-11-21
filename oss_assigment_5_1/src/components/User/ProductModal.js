import React, { useState, useEffect } from 'react';

const ProductModal = ({ mode, targetData, closeModal, refreshData, apiUrl }) => {
    const [formData, setFormData] = useState({ id: '', name: '', price: '', category: '' });

    useEffect(() => {
        if (mode === 'edit' && targetData) {
            setFormData({ ...targetData });
        } else {
            setFormData({ id: '', name: '', price: '', category: '' });
        }
    }, [mode, targetData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async () => {
        if (!formData.name || !formData.price) return alert("필수 입력 항목이 비어있습니다.");
        try {
            const method = mode === 'create' ? 'POST' : 'PUT';
            const url = mode === 'create' ? apiUrl : `${apiUrl}/${formData.id}`;
            const payload = { ...formData };
            if (mode === 'create') delete payload.id;

            await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            refreshData();
            closeModal();
        } catch (error) { console.error("Error:", error); }
    };

    return (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{mode === 'create' ? '상품 추가' : '상품 수정'}</h5>
                        <button type="button" className="btn-close" onClick={closeModal}></button>
                    </div>
                    <div className="modal-body">
                        {mode === 'edit' && <div className="mb-3"><label>ID</label><input className="form-control" value={formData.id} disabled /></div>}
                        <div className="mb-3"><label>Name</label><input name="name" className="form-control" value={formData.name} onChange={handleChange} /></div>
                        <div className="mb-3"><label>Price</label><input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} /></div>
                        <div className="mb-3"><label>Category</label><input name="category" className="form-control" value={formData.category} onChange={handleChange} /></div>
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={closeModal}>취소</button>
                        <button className="btn btn-primary" onClick={handleSubmit}>저장</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductModal;