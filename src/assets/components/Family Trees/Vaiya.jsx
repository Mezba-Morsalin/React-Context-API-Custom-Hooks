import React, { use, useContext } from 'react';
import { MoneyContext } from './FamilyTrees';

const Vaiya = () => {
    const [money, setMoney] = use(MoneyContext);

    const handleAddMoney = () => {
        setMoney(money + 1000);;
    };

    return (
        <div style={{ width: '100%' }}>
            <h3>Vaiya</h3>
            <button onClick={handleAddMoney}>Add 1000 tk</button>
            <button onClick={()=> setMoney(money + 500)}>Add Money 500 tk to Chacha</button>
        </div>
    );
};

export default Vaiya;