import React from 'react';

const ActionForm = () => {
    const handleForm = (formData) =>  {
        console.log(formData.get('name'));
        console.log(formData.get('email'));
        console.log(formData.get('phone'));
    }
    return (
        <form style={{
            marginTop : '30px'
        }} action={handleForm}>
            <input type="text" name='name' placeholder='Your Name' /><br />
            <input type="email" name='email' placeholder='Your Email' /><br />
            <input type="tel" name="phone" id="" /><br />
            <input type="submit" value="Submit" />
        </form>
    );
};

export default ActionForm;