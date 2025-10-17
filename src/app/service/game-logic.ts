import { Injectable } from '@angular/core';
import { Point, GameState } from './point.model';
// import { BoardService } from './board.service';
// import { PlayerService } from './player.service';
import { BoardService } from './board';
import { PlayerService } from './player';

@Injectable({
  providedIn: 'root'
})
export class GameLogicService {
  private gameState: GameState;
  private readonly boundary = 30;

  constructor(
    private boardService: BoardService,
    private playerService: PlayerService
  ) {
    this.gameState = this.getInitialGameState();
  }

  private getInitialGameState(): GameState {
    return {
      points: this.boardService.getPoints(),
      playerOnePoints: [],
      playerTwoPoints: [],
      isPlayerOneTurn: true,
      turnsPlayed: 0,
      isPickedUp: true,
      gamePhase: 'placement',
      winner: null,
      error: undefined,
    };
  }

  resetGame(): void {
    this.gameState = this.getInitialGameState();
    this.boardService.drawBoard();
  }

  handleClick(mx: number, my: number): void {
    if (this.gameState.winner) {
      this.gameState.error = 'Game is already over';
      return;
    }

    this.gameState.error = '';

    if (this.gameState.turnsPlayed < 6) {
      this.handlePlacementPhase(mx, my);
    } else {
      this.handleMovementPhase(mx, my);
    }
  }

  private handlePlacementPhase(mx: number, my: number): void {
    const point = this.boardService.getIntersectionAtPosition(mx, my, this.boundary);
    
    if (!point) {
      this.gameState.error = 'Invalid position - must be closer to a point';
      return;
    }

    if (!this.isPointAvailable(point)) {
      this.gameState.error = 'Point is already occupied';
      return;
    }

    this.removePoint(point);

    const color = this.playerService.getPlayerColor(this.gameState.isPlayerOneTurn ? 1 : 2);
    this.boardService.drawPlayerPiece(point.x, point.y, color);

    if (this.gameState.isPlayerOneTurn) {
      this.gameState.playerOnePoints.push(point);
    } else {
      this.gameState.playerTwoPoints.push(point);
    }

    if (this.checkWin(this.gameState.isPlayerOneTurn ? this.gameState.playerOnePoints : this.gameState.playerTwoPoints)) {
      this.gameState.winner = this.gameState.isPlayerOneTurn ? 'playerOne' : 'playerTwo';
      return;
    }

    this.gameState.isPlayerOneTurn = !this.gameState.isPlayerOneTurn;
    this.gameState.turnsPlayed++;

    if (this.gameState.turnsPlayed >= 6 && this.gameState.points.length === 0) {
      this.gameState.gamePhase = 'movement';
    }
  }

  private handleMovementPhase(mx: number, my: number): void {
    if (this.gameState.isPickedUp) {
      this.handlePieceSelection(mx, my);
    } else {
      this.handlePieceMovement(mx, my);
    }
  }

  private handlePieceSelection(mx: number, my: number): void {
    const currentPlayerPoints = this.gameState.isPlayerOneTurn ? 
      this.gameState.playerOnePoints : this.gameState.playerTwoPoints;
    
    const point = this.findPlayerPointAtPosition(currentPlayerPoints, mx, my);
    
    if (!point) {
      this.gameState.error = 'Cannot select piece - not your piece or invalid position';
      return;
    }

    if (this.isPieceBlocked(point)) {
      this.gameState.error = 'Cannot move that piece - it is blocked';
      return;
    }

    this.gameState.oldValue = point;
    this.boardService.clearPlayerPiece(point.x, point.y);
    this.removePlayerPoint(point);
    this.gameState.isPickedUp = false;

    // this.redrawBoard()
  }

  private handlePieceMovement(mx: number, my: number): void {
    const targetPoint = this.boardService.getIntersectionAtPosition(mx, my, this.boundary);
    
    if (!targetPoint || !this.gameState.oldValue) {
      this.gameState.error = 'Invalid target position';
      return;
    }

    if (!this.isValidMove(this.gameState.oldValue, targetPoint)) {
      this.gameState.points.push(this.gameState.oldValue);
      const color = this.playerService.getPlayerColor(this.gameState.isPlayerOneTurn ? 1 : 2);
      this.boardService.drawPlayerPiece(this.gameState.oldValue.x, this.gameState.oldValue.y, color);
      
      if (this.gameState.isPlayerOneTurn) {
        this.gameState.playerOnePoints.push(this.gameState.oldValue);
      } else {
        this.gameState.playerTwoPoints.push(this.gameState.oldValue);
      }
      
      this.gameState.isPickedUp = true;
      this.gameState.error = 'Invalid move - not an adjacent position';
      return;
    }

    this.removePoint(targetPoint);

    const color = this.playerService.getPlayerColor(this.gameState.isPlayerOneTurn ? 1 : 2);
    this.boardService.drawPlayerPiece(targetPoint.x, targetPoint.y, color);

    if (this.gameState.isPlayerOneTurn) {
      this.gameState.playerOnePoints.push(targetPoint);
    } else {
      this.gameState.playerTwoPoints.push(targetPoint);
    }

    this.gameState.points.push(this.gameState.oldValue);

    if (this.checkWin(this.gameState.isPlayerOneTurn ? this.gameState.playerOnePoints : this.gameState.playerTwoPoints)) {
      this.gameState.winner = this.gameState.isPlayerOneTurn ? 'playerOne' : 'playerTwo';
      return;
    }

    this.gameState.isPlayerOneTurn = !this.gameState.isPlayerOneTurn;
    this.gameState.isPickedUp = true;
  }

  private isPointAvailable(point: Point): boolean {
    return this.gameState.points.some(p => p.x === point.x && p.y === point.y);
  }

  private removePoint(point: Point): void {
    const index = this.gameState.points.findIndex(p => p.x === point.x && p.y === point.y);
    if (index !== -1) {
      this.gameState.points.splice(index, 1);
    }
  }

  private removePlayerPoint(point: Point): void {
    if (this.gameState.isPlayerOneTurn) {
      const index = this.gameState.playerOnePoints.findIndex(p => p.x === point.x && p.y === point.y);
      if (index !== -1) {
        this.gameState.playerOnePoints.splice(index, 1);
      }
    } else {
      const index = this.gameState.playerTwoPoints.findIndex(p => p.x === point.x && p.y === point.y);
      if (index !== -1) {
        this.gameState.playerTwoPoints.splice(index, 1);
      }
    }
  }

  private findPlayerPointAtPosition(points: Point[], mx: number, my: number): Point | null {
    for (const point of points) {
      if ((point.x + this.boundary > mx && point.x - this.boundary < mx) && 
          (point.y + this.boundary > my && point.y - this.boundary < my)) {
        return point;
      }
    }
    return null;
  }

  private isPieceBlocked(point: Point): boolean {
    const possibleMoves = this.getPossibleMoves(point);
    
    for (const move of possibleMoves) {
      if (this.isPointAvailable(move)) {
        return false;
      }
    }
    
    return true;
  }

  private getPossibleMoves(point: Point): Point[] {
    const moves: Point[] = [];
    const { x, y } = point;

    if (x === 20 && y === 20) {
      moves.push({ x: 20, y: 160 }, { x: 160, y: 20 }, { x: 160, y: 160 });
    } else if (x === 20 && y === 160) {
      moves.push({ x: 20, y: 20 }, { x: 20, y: 300 }, { x: 160, y: 160 });
    } else if (x === 20 && y === 300) {
      moves.push({ x: 20, y: 160 }, { x: 160, y: 300 }, { x: 160, y: 160 });
    } else if (x === 160 && y === 20) {
      moves.push({ x: 20, y: 20 }, { x: 300, y: 20 }, { x: 160, y: 160 });
    } else if (x === 160 && y === 160) {
      moves.push(...this.gameState.points);
    } else if (x === 160 && y === 300) {
      moves.push({ x: 20, y: 300 }, { x: 300, y: 300 }, { x: 160, y: 160 });
    } else if (x === 300 && y === 20) {
      moves.push({ x: 160, y: 20 }, { x: 300, y: 160 }, { x: 160, y: 160 });
    } else if (x === 300 && y === 160) {
      moves.push({ x: 300, y: 20 }, { x: 300, y: 300 }, { x: 160, y: 160 });
    } else if (x === 300 && y === 300) {
      moves.push({ x: 300, y: 160 }, { x: 160, y: 300 }, { x: 160, y: 160 });
    }

    return moves;
  }

  private isValidMove(from: Point, to: Point): boolean {
    const possibleMoves = this.getPossibleMoves(from);
    return possibleMoves.some(move => move.x === to.x && move.y === to.y);
  }

  checkWin(playerPoints: Point[]): boolean {
    if (playerPoints.length < 3) return false;

    // Check rows
    const rows = [20, 160, 300];
    for (const y of rows) {
      if (playerPoints.filter(p => p.y === y).length === 3) {
        return true;
      }
    }

    // Check columns
    const columns = [20, 160, 300];
    for (const x of columns) {
      if (playerPoints.filter(p => p.x === x).length === 3) {
        return true;
      }
    }

    // Check diagonals
    const diagonal1 = playerPoints.filter(p => 
      (p.x === 20 && p.y === 20) || 
      (p.x === 160 && p.y === 160) || 
      (p.x === 300 && p.y === 300)
    ).length === 3;

    const diagonal2 = playerPoints.filter(p => 
      (p.x === 20 && p.y === 300) || 
      (p.x === 160 && p.y === 160) || 
      (p.x === 300 && p.y === 20)
    ).length === 3;

    return diagonal1 || diagonal2;
  }




  getGameState(): GameState {
    return { ...this.gameState };
  }

  getCurrentPlayer(): string {
    return this.gameState.isPlayerOneTurn ? '1' : '2';
  }

  getGamePhase(): string {
    return this.gameState.gamePhase;
  }

  getWinner(): 'playerOne' | 'playerTwo' | null | undefined {
    return this.gameState.winner;
  }

  getError(): string | undefined {
    return this.gameState.error;
  }
}