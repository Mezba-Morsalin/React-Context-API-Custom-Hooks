import React from 'react';
import useCustomInputField from '../CustomInputField/CustomInputField';

const HookFrom = () => {
    const [name , nameOnChange] = useCustomInputField('');
    const [email, emailOnChange] = useCustomInputField('');
    const [password, passwordOnChange] = useCustomInputField('');
    const [tel, telOnChange] = useCustomInputField('');
    const handleSubmit = e => {
        e.preventDefault();
        console.log('Submit', name, email, password, tel)
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name={name} onChange={nameOnChange}/><br />
            <input type="email" name={email} onChange={emailOnChange}/><br />
            <input type="password" name={password} onChange={passwordOnChange}/><br />
            <input type="tel" name={tel} onChange={telOnChange}/><br />
            <input type="submit" value="Submit" />
        </form>
    );
};

export default HookFrom;