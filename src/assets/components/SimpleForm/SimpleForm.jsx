import React from 'react';

const SimpleForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted', e.target.name.value)
        console.log('Form Submitted', e.target.email.value)
        console.log('Form Submitted', e.target.phone.value)
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name='name' placeholder='Your Name' /><br />
            <input type="email" name='email' placeholder='Your Email' /><br />
            <input type="tel" name="phone" id="" /><br />
            <input type="submit" value="Submit" />
        </form>
    );
};

export default SimpleForm;