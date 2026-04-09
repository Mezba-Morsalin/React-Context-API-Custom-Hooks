import React, { useContext } from 'react';
import { AssetContext } from './FamilyTrees';

const Ami = () => {
    const receiveContext = useContext(AssetContext)
    return (
        <div style={{
            width : '100%'
        }}>
            <h3>Ami</h3>
            <p>{receiveContext}</p>
        </div>
    );
};

export default Ami;