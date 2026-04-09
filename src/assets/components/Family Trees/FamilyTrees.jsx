import React, { createContext, useState } from 'react';
import Dada from './Dada';
import './FamilyTrees.css';

export const AssetContext = createContext('');
export const MoneyContext = createContext(0);

const FamilyTrees = () => {
    const asset = 'gold';
    const [money, setMoney] = useState(0);

    return (
        <div className='family-trees'>
            <MoneyContext value={[money, setMoney]}>
                <AssetContext.Provider value={asset}>
                    <h1>Family Money : {money}</h1>
                    <Dada></Dada>
                </AssetContext.Provider>
            </MoneyContext>
        </div>
    );
};

export default FamilyTrees;