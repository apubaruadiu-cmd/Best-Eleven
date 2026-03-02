import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const Selected = ({selectedPlayers, removePlayer}) => {
    return (
        <div className='max-w-[1200px] m-auto my-10 grid grid-cols-1 md:grid-cols-3 gap-5'>
            {
                selectedPlayers.map(player => <SelectedCard removePlayer={removePlayer} player={player}></SelectedCard>)
            }
        </div>
    );
};

export default Selected;