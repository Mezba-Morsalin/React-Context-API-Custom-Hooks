import React from 'react';

const ProductTable = ({products}) => {
    return (
        <div>
            <h2 style={{
                marginTop : '30px'
            }}>Products : {products.length}</h2>
            <table>
                <thead>
                    <tr>
                        <th>No.1</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product, index) => <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{product.quantity}</td>
                        <td></td>
                    </tr>)
                    }
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;