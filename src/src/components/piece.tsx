import { useState } from "react";

// import { useRef, type Ref } from "react";
import '../style/piece.css';
import React from "react";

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

    buildPiece(pieceTypeBuilder: [number,number]=this.pieceType, pieceSelectedBuilder: boolean = this.selected){
        
        const [selected, setSelected] = React.useState(pieceSelectedBuilder);
        
        return (
            <div 
            className={selected ? "piece selected" : "piece"}
            style={{
                backgroundPosition: `${pieceTypeBuilder[0] * 20}% ${pieceTypeBuilder[1] * 100}%`
            }}
            onClick={()=>{
                setSelected(!selected)
                this.pieceClicked()
            }}
            />
        );
    }

    pieceClicked = () => {
        // DEBUG
        console.log(`Hi! I'm a piece, and I have been clicked!`);
        // -----

        this.selected = true;
    }
}

function Piece({ pieceType, pieceSelected }: PieceAttributes) {
    const piece = new PieceClass(pieceType, pieceSelected);

    // console.log(pieceType);
    return piece.buildPiece();
}

export default Piece;