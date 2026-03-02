import React, { useState } from 'react';
import { toast } from 'react-toastify';

const PlayerCard = ({player, setAvailableBalance, availableBalance, setSelectedPlayers, selectedPlayers}) => {
    const [selected, setSelected] = useState(false);

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.player_price.split("$").join("").split(",").join(""));

        if(availableBalance < playerPrice){
            toast("Not Enough Coin");
            return
        }

        if(selectedPlayers.length === 6){
            toast("6 Players Already Selected!");
            return
        }

        setSelected(true);
        setAvailableBalance(
            availableBalance - playerPrice
        );
        setSelectedPlayers([...selectedPlayers, playerData])
        toast("Player Selected")
    }

    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img className='h-[350px] object-cover'
                    src={player.player_image}
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{player.player_name}</h2>
                    <p>{player.player_country}</p>
                    <p>{player.player_role}</p>
                    <p>Rating: {player.player_rating}</p>
                    <p>{player.player_bating_style}</p>
                    <p>{player.player_bowling_style}</p>
                    <p>Price: {player.player_price}</p>
                    <div className="card-actions justify-end">
                    <button disabled={selected} onClick={()=>{handleSelected(player)}} className="btn">{selected ? "Selected" : "Choose Player"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;