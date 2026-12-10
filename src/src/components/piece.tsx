// import { useRef, type Ref } from "react";
import '../style/piece.css';

interface PieceAttributes {
    pieceType: [number,number]; // [0,0] -> [5,1]
    pieceSelected: boolean;
}

/*
For the pieceType property:
    Colors:
        Black is [x,0]
        White is [x,1]

    Pieces:
        [0,y]: Queen
        [1,y]: King
        [2,y]: Rook
        [3,y]: Knight
        [4,y]: Bishop
        [5,y]: Pawn
*/

class PieceClass {
    pieceType: [number,number];
    selected: boolean;

    constructor(pieceType: [number,number], selected: boolean) {
        this.pieceType = pieceType;
        this.selected = selected;
    }

    buildPiece(pieceTypeBuilder: [number,number]=this.pieceType){
        return (
            <div 
            className={this.selected ? "piece selected" : "piece"}
            style={{
                backgroundPosition: `${pieceTypeBuilder[0] * 20}% ${pieceTypeBuilder[1] * 100}%`
            }}
            onClick={this.pieceClicked}
            />
        );
    }

    pieceClicked() {
        // DEBUG
        console.log(`Hi! I'm a piece, and I have been clicked!`);
        // -----
    }
}

function Piece({ pieceType, pieceSelected }: PieceAttributes) {
    const piece = new PieceClass(pieceType, pieceSelected);

    // console.log(pieceType);
    return piece.buildPiece();
}

export default Piece;