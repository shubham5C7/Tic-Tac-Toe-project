import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Player from "./components/player";
import Log from "./components/Log";
import GameOver from './components/GameOver';
import { WINNING_COMBINATIONS } from "./components/winning-combinations";

function  derviedActivePlayer(gameTurn){
      let currentPlayer="X";

  if( gameTurn.length > 0 && gameTurn[0].player==="X"){
    currentPlayer='O';
  }
return currentPlayer;
}

const PLAYERS={
    X:'Player 1',
    O:'Player 2'
};

 const INITIAL_GAME_BOARD=[
        [null,null,null],
         [null,null,null],
          [null,null,null],
    ];

    function derviedGameBoard(gameTurns){
         let gameBoard=[...INITIAL_GAME_BOARD.map(array=>[...array])];

 for(let turn of gameTurns){    
    const  { square,player }=turn;
    const { row , col }=square;

    gameBoard[row][col]=player;
 } 
 return gameBoard;
    }

function derviedwinner(gameBoard,players){
    
let winner;

  for(const combinations of WINNING_COMBINATIONS){
    const firstsquareSymbol=gameBoard[combinations[0].row][combinations[0].column];
    const secondquareSymbol=gameBoard[combinations[1].row][combinations[1].column];
    const thirdsquareSymbol=gameBoard[combinations[2].row][combinations[2].column];

    if(firstsquareSymbol && 
        firstsquareSymbol===secondquareSymbol && 
        firstsquareSymbol===thirdsquareSymbol){
            
     winner=players[firstsquareSymbol];
     
    }

  }
  return winner;
}

function App() {
    const [players,setPlayers]=useState(PLAYERS)
   // const [activePlayer,setActivePlayer]=useState('X');
    const [gameTurn,setGameTurn]=useState([]);
    // const [hasWinner]=useState(false) --> we can use gameTurns

//dervied state
const activePlayer=derviedActivePlayer(gameTurn);

const gameBoard=derviedGameBoard(gameTurn);

const winner=derviedwinner(gameBoard,players);

const hasDraw=gameTurn.length===9 && !winner;

 function handleSelect(rowIndex,colIndex){
       // setActivePlayer((currentActivePlayer)=>currentActivePlayer==="X"?'O' :'X');
        setGameTurn(prevTurns =>{
  const currentPlayer=derviedActivePlayer(prevTurns);

    const updatedTurns = [{square:{row: rowIndex, col:colIndex},player:activePlayer  },
         ...prevTurns];
         return updatedTurns;
        });
    }

function handlereStart(){
    setGameTurn([]);
}

function handlePlayerNameChange(symbol,newName){
    setPlayers(prevPlayers =>{
        return {
            ...prevPlayers,
        [symbol]:newName
        };
    });
}
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
           initialName={PLAYERS.X}
            symbol="X"
             isActive={activePlayer==="X"}
             onChangeName={handlePlayerNameChange}
             />
          <Player 
          initialName={PLAYERS.O}
           symbol="O" 
           isActive={activePlayer==="O"}
              onChangeName={handlePlayerNameChange}
           />

        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handlereStart}/>}
       <GameBoard
        onSelect={handleSelect} board={gameBoard}
      // turns={gameTurn}
       />
      </div>
      <Log  turns={gameTurn}/>
    </main>
  );
}

export default App;