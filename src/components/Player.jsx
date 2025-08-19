import { useState } from 'react';

export default function Player({ intialName, symbol,isActive,onChangeName}) {
  const [ isEditing, setIsEditing ] = useState(false);
  const [playerName,setPlayerName] =useState(intialName);

  function handleEditClick() {
    setIsEditing((isEditing)=>!isEditing);

    if(isEditing){
    onChangeName(symbol,playerName);
    }
  }

   function handleChange(e){
    setPlayerName(e.target.value);
  }

  let editPlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editPlayerName= 
    (<input
     type="text" 
     required
      value={playerName}
      onChange={handleChange}
      />);
  }

  return (
    <li className={isActive ?'active':undefined}>
      <span className="player">
        {editPlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ?"save" :"Edit"}</button>
    </li>
  );
}
