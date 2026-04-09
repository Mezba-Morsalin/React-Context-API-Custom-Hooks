import React, { useState } from 'react';

const ControlForm = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('')
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted')
         if (password.length < 6) {
            setError('Password Must be 6 Character or Long')
        }
        else {
            setError('')
        }
    }
    const passwordOnChange = e => {
        console.log(e.target.value)
         setPassword(e.target.value)
        //  if (password.length < 6) {
        //     setError('Password Must be 6 Character or Long')
        // }
        // else {
        //     setError('')
        // }
    }
    return (
        <>
        <form onSubmit={handleSubmit}>
            <input type="email" name='email' placeholder='Your Email'  required /><br />
            <input type="password" onChange={passwordOnChange} defaultValue={password} name="password" id="" /><br />
            <input type="submit" value="Submit" />
        </form>
        <p style={{
            color : 'red'
        }}>{error}</p>
        </>
    );
};

export default ControlForm;