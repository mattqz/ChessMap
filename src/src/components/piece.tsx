// import { useEffect, useRef } from "react";
import '../style/piece.css';

interface PieceTypes {
    pieceType: [number,number] // [0,0] -> [5,1]
}

/*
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

    constructor(pieceType: [number,number]) {
        this.pieceType = pieceType;
        this.selected = false;
    }

    buildPiece(pieceTypeBuilder: [number,number]=this.pieceType){
        return (
            <div 
            className="piece"
            style={{
                backgroundPosition: `${pieceTypeBuilder[0] * 20}% ${pieceTypeBuilder[1] * 100}%`
            }}
            />
        )
    }

    get checkSelected() {
        return this.selected;
    }

    set setSelected(value: boolean){
        this.selected = value;
    }
}

function Piece({ pieceType }: PieceTypes) {
    let selected: boolean = false;
    const piece = new PieceClass(pieceType);

    // console.log(pieceType);
    return piece.buildPiece();
}

export default Piece;