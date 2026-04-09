import React, { useRef } from 'react';

const UnControlForm = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('')
    const handleSubmit = (e) => {
        e.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        console.log(email, password)
    }
    return (
        <form onSubmit={handleSubmit}>
            <input ref={emailRef} type="email" name='email' placeholder='Your Email'  required /><br />
            <input ref={passwordRef} type="password" name="password" id="" /><br />
            <input type="submit" value="Submit" />
        </form>
    );
};

export default UnControlForm;