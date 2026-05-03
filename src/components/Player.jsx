import { useState } from "react"

export default function Player({initialName, symbol, isActive, onChangeName})
{
    const [isEditing, setIsEditing]= useState(false)
    const [playerName, setPlayerName]= useState(initialName)
    console.log(isEditing)
    function handleEditClick(){
        setIsEditing(editing => !editing)
        if (isEditing)
            onChangeName(symbol,playerName)
    }
    function handleChange(e){
        setPlayerName(e.target.value)
    }

    return(
        <li className={isActive?'active':undefined}>
          <span className="player">
            {isEditing?
                <input required onChange={(e)=>handleChange(e)} value = {playerName}></input>:
                <span className="player-name">{playerName}
            </span>}
            <span className="player-symbol">{symbol}</span>
            <button onClick={handleEditClick}>{isEditing?"Save":"Edit"}</button>
          </span>
        </li>
    )
}