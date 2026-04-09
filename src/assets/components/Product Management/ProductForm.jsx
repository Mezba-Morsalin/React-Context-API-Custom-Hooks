import React from 'react';

const ProductForm = ({ handleProducts }) => {

    const handleProductSubmit = e => {
        e.preventDefault();

        const name = e.target.name.value;
        const price = Number(e.target.price.value);
        const quantity = Number(e.target.quantity.value);

        if (name.length === 0) {
            alert('Please Provide a Product Name');
            return;
        }

        if (!price) {
            alert('Please Provide a Product Price');
            return;
        }

        if (price < 0) {
            alert(`Negative Number Can't be Valid`);
            return;
        }

        if (quantity <= 0) {
            alert('Quantity must be greater than 0');
            return;
        }

        const product = { name, price, quantity };

        handleProducts(product);
    };

    return (
        <form onSubmit={handleProductSubmit}>
            <input type="text" name="name" /><br />
            <input type="number" name="price" /><br />
            <input type="number" name="quantity" /><br />
            <input type="submit" value="Submit" />
        </form>
    );
};

export default ProductForm;