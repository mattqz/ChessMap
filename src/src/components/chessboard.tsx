// Importing CSS3 for the website
import '../style/chessboard.css'

function getSquare(id: string, row?: number, col?: number) {
    if (!(row === undefined) && !(col === undefined)){
        return (
            console.log(
                <td
                    className={(row + col) % 2 === 0 ? "white" : "black"}
                    id={id}
                />
            )
        );
    }

    else {
        return (
            console.log(
                <td
                    id={id}
                />
            )
        );
    }
}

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
                    </div>
                </td>
            ))}
        </tr>
    ));
}

function Chessboard() {
    // getSquare("a1")

    return (
        <table>
            <tbody>
                {assembleBoard()}
            </tbody>
        </table>
    )
}

export default Chessboard
