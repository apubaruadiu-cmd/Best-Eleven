import React from 'react';

const SelectedCard = ({player, removePlayer}) => {
    const handleRemove = () => {
        removePlayer(player)
    }
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                    src={player.player_image}
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{player.player_name}</h2>
                    <p>{player.player_role}</p>
                    <div className="card-actions justify-end">
                    <button onClick={handleRemove} className="btn btn-primary">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SelectedCard;