import { Suspense, useState } from 'react';
import './App.css'
import Header from './components/Header/Header'
import Available from './components/Available/Available';
import Selected from './components/Selected/Selected';
import { ToastContainer } from 'react-toastify';



const fetchPlayers = async () => {
  const res = await fetch('/players.json');
  return res.json();
}

const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000000);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filteredData = selectedPlayers.filter(ply => ply.player_name != p.player_name);
    setSelectedPlayers(filteredData);
    setAvailableBalance(availableBalance+parseInt(p.player_price.split("$").join("").split(",").join("")))
  }

  return (
    <>
      <Header availableBalance={availableBalance}></Header>
      <div className='max-w-[1200px] mx-auto flex justify-between gap-4 items-center mt-5'>
        <h2 className='font-bold text-2xl'>{toggle?"Available Palyers":`Selected Players (${selectedPlayers.length}/6)`}</h2>

        <div className='font-bold'>
          <button onClick={()=> setToggle(true)} className={`py-3 px-5 border-1 border-gray-300 border-r-0 rounded-l-xl ${toggle===true?"bg-[#E7FE29]":""}`}>Available</button>
          <button onClick={()=> setToggle(false)} className={`py-3 px-5 border-1 border-gray-300 border-l-0 rounded-r-xl ${toggle===false?"bg-[#E7FE29]":""}`}>Selected <span>({selectedPlayers.length})</span></button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
          <Available selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise = {playersPromise}></Available>
      </Suspense> : <Selected removePlayer={removePlayer} selectedPlayers={selectedPlayers}></Selected>
      }
      
      <ToastContainer />
    </>
  )
}

export default App
