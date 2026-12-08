import '../style/piece.css';

interface PieceTypes {
    pieceType: [number,number] // [0,0] -> [5,1]
}

function Piece({ pieceType }: PieceTypes) { 
    // console.log(pieceType);
    return (
        <div 
        className="piece"
        style={{
            backgroundPosition: `${pieceType[0] * 20}% ${pieceType[1] * 100}%`
        }}
        >

        </div>
    )
}

export default Piece;