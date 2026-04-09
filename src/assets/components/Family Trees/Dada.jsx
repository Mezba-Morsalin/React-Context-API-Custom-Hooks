import React from 'react';
import Baba from './Baba';
import Chacha from './Chacha';

const Dada = () => {
    return (
        <div>
            <h3>Dada</h3>
            <p style={{
                display : 'flex',
                justifyContent : 'space-between',
                gap : '30px'
            }}>
                <Baba></Baba>
                <Chacha></Chacha>
            </p>
        </div>
    );
};

export default Dada;