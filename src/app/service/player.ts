import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

  private playerOneColor = 'rgba(255, 0, 0, 0.7)';
  private playerTwoColor = 'rgba(0, 0, 255, 0.7)';

  constructor() {}

  getPlayerColor(playerNumber: number): string {
    return playerNumber === 1 ? this.playerOneColor : this.playerTwoColor;
  }

  getPlayerName(playerNumber: number): string {
    return `Player ${playerNumber}`;
  }
  
}
