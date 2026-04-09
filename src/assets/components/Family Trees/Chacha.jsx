import React, { useContext } from 'react';
import ChacharChele from './ChacharChele';
import ChacharMeye from './ChacharMeye';
import { MoneyContext } from './FamilyTrees';

const Chacha = () => {
    const [money] = useContext(MoneyContext); 
    return (
        <div style={{
            width : '100%'
        }}>
            <h3 style={{
                textAlign : 'center'
            }}>Chacha</h3>
            <p>Chacha Need To Money : {money}</p>
            <p style={{
                display : 'flex',
                justifyContent : 'space-between',
                gap : '20px',
                width : '100%'
            }}>
                <ChacharChele></ChacharChele>
                <ChacharMeye></ChacharMeye>
        </p>
        </div>
    );
};

export default Chacha;