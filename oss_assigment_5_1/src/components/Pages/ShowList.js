import React, { useState, useEffect } from 'react';
import Layout from '../Layout/Layout';
import ProductModal from '../User/ProductModal';

const API_URL = 'https://6917baba21a96359486dc4b7.mockapi.io/products';

const ShowList = () => {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const fetchProducts = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setProducts(data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm('삭제하시겠습니까?')) {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchProducts();
        }
    };

    const openModal = (mode, product = null) => {
        setModalMode(mode);
        setSelectedProduct(product);
        setShowModal(true);
    };

    return (
        <Layout>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>상품 목록</h2>
                <button className="btn btn-primary" onClick={() => openModal('create')}>+ 추가</button>
            </div>
            <ul className="list-group shadow-sm">
                {products.map(item => (
                    <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            <span className="badge bg-secondary me-2">{item.id}</span>
                            <strong>{item.name}</strong> ({item.category})
                        </div>
                        <div>
                            <span className="me-3 fw-bold">₩{Number(item.price).toLocaleString()}</span>
                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openModal('edit', item)}>수정</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>삭제</button>
                        </div>
                    </li>
                ))}
            </ul>
            {showModal && <ProductModal mode={modalMode} targetData={selectedProduct} closeModal={() => setShowModal(false)} refreshData={fetchProducts} apiUrl={API_URL} />}
        </Layout>
    );
};
export default ShowList;