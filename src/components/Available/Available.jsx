import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const Available = ({playersPromise, setAvailableBalance, availableBalance, setSelectedPlayers, selectedPlayers}) => {
    const playersData = use(playersPromise);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1200px] m-auto my-10">
            {
                playersData.map(player => <PlayerCard selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)
            }
            
        </div>
    );
};

export default Available;