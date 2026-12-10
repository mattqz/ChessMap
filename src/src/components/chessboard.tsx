// Importing CSS3 for the website
import '../style/chessboard.css'

import Piece from './piece';

// function getSquare(id: string) {
//     return (
//         <td
//             id={id}
//         />
//     );
// }

function assembleBoard(){
    const rows: number = 8;
    const cols: number = 8;
    const chrs: string[] = ['a','b','c','d','e','f','g','h'];

    return Array.from({ length: rows }, (_, i) => (
        <tr key={i}>
            {Array.from({ length: cols }, (_, j) => (
                <td 
                key={j} 
                className={(i + j) % 2 === 0 ? "whiteTile" : "blackTile"}
                id={(8-i).toString() + chrs[j].toString()}
                >
                    <div className='tileContent'>
                        {(j == 0) ? <div className='tileTopText'>{8-i}</div> : <div className='tileTopText'></div>}
                        {(i === 7) ? <div className="tileBottomText">{chrs[j]}</div> : <div className="tileBottomText"></div>}

                        <div className="pieceBox">
                            {fillBoard((8-i).toString() + chrs[j])}
                        </div>
                    </div>
                </td>
            ))}
        </tr>
    ));
}

function fillBoard(id: string){
    // console.log("FILLING");

    // console.log(getSquare("a2"));
    // getSquare("a2")

    const initialPosition: Record<string, [number,number]> = {
        // White Pawns
        "2a": [5,1],
        "2b": [5,1],
        "2c": [5,1],
        "2d": [5,1],
        "2e": [5,1],
        "2f": [5,1],
        "2g": [5,1],
        "2h": [5,1],

        // White Backrow
        "1a": [2,1],
        "1b": [3,1],
        "1c": [4,1],
        "1d": [0,1],
        "1e": [1,1],
        "1f": [4,1],
        "1g": [3,1],
        "1h": [2,1],

        // Black Pawns
        "7a": [5,0],
        "7b": [5,0],
        "7c": [5,0],
        "7d": [5,0],
        "7e": [5,0],
        "7f": [5,0],
        "7g": [5,0],
        "7h": [5,0],

        // Black Backrow
        "8a": [2,0],
        "8b": [3,0],
        "8c": [4,0],
        "8d": [0,0],
        "8e": [1,0],
        "8f": [4,0],
        "8g": [3,0],
        "8h": [2,0]
    };

    const position = initialPosition[id];

    return position ? <Piece pieceType={position} /> : null;
}

function Chessboard() {
    // getSquare("a1")
    return (
        <table className="chessboard">
            <tbody>
                {assembleBoard()}
            </tbody>
        </table>
    )
}

export default Chessboard
