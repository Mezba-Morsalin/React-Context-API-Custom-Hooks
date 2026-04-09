import React from 'react';
import Ami from './Ami';
import Vaiya from './Vaiya';

const Baba = () => {
    return (
        <div style={{
            width : '100%'
        }}>
            <h3>Baba</h3>
            <p style={{
                display : 'flex',
                gap : '20px',
                width : '100%'
            }}>
                <Ami></Ami>
                <Vaiya></Vaiya>
        </p>
        </div>
        
    );
};

export default Baba;