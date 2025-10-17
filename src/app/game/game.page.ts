import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardContent, IonCard, IonCardHeader, IonCardTitle, IonButton, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { BoardService } from '../service/board';
import { PlayerService } from '../service/player';
import { GameLogicService } from '../service/game-logic';
import { GameState } from '../service/point.model';
import { addIcons } from 'ionicons'
import { arrowBackOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-game',
  templateUrl: './game.page.html',
  styleUrls: ['./game.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader, 
    IonTitle, 
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButton,
    RouterLink
  ]
})


export class GamePage  implements  AfterViewInit, OnInit, OnDestroy {

  @ViewChild('gameCanvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  // Game state properties
  currentPlayer: string = '1';
  gamePhase: string = 'placement';
  errorMessage: string = '';
  winner : 'playerOne' | 'playerTwo' | null | undefined;
  isGameActive: boolean = true;

   // Animation and visual properties
  private animationFrameId: number = 0;
  showInstructions: boolean = true;

  // Game statistics
  playerOneWins: number = 0;
  playerTwoWins: number = 0;
  totalGames: number = 0;

  // gameLogicService: GameLogicService;




  constructor(private boardService:BoardService,
              private gameLogicService:GameLogicService,
              private playerService:PlayerService,
              private cdr:ChangeDetectorRef
  ) {
    // this.gameLogicService = gameLogicService;
  addIcons({ arrowBackOutline });
   }

   ngOnInit(): void {
    this.loadGameStats();
  }

  ngAfterViewInit(): void {
    this.initializeGame();
    this.startGameLoop();
  }

  ngOnDestroy(): void {
    this.stopGameLoop();
  }


  /**
   * Initialize the game board and set up initial state
   */
  private initializeGame(): void {
    try {
      this.boardService.initialize(this.canvasRef.nativeElement);
      this.updateGameStatus();
      
      // Add a small delay to ensure the canvas is fully rendered
      setTimeout(() => {
        this.boardService.resizeCanvas(320, 320);
        this.cdr.detectChanges();
      }, 100);
    } catch (error) {
      console.error('Error initializing game board:', error);
      this.errorMessage = 'Failed to initialize game board. Please refresh the page.';
      this.cdr.detectChanges();
    }
  }


   /**
   * Main game loop for animations and updates
   */
  private startGameLoop(): void {
    const gameLoop = () => {
      this.animationFrameId = requestAnimationFrame(gameLoop);
      // Add any continuous animations or updates here
    };
    gameLoop();
  }

  private stopGameLoop(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  /**
   * Handle canvas click events
   */
  onCanvasClick(event: MouseEvent): void {
    if (!this.isGameActive || this.winner) return;

    try {
      const rect = this.canvasRef.nativeElement.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;

      // Validate click coordinates
      if (this.isValidClick(mx, my)) {
        this.gameLogicService.handleClick(mx, my);
        this.updateGameStatus();
        
        // Check if game ended and update stats
        if (this.winner) {
          this.updateGameStats();
        }
      }
    } catch (error) {
      console.error('Error handling canvas click:', error);
      this.errorMessage = 'An error occurred during game play.';
      this.cdr.detectChanges();
    }
  }

  /**
   * Validate if the click coordinates are within the canvas
   */
  private isValidClick(mx: number, my: number): boolean {
    return mx >= 0 && mx <= this.canvasRef.nativeElement.width && 
           my >= 0 && my <= this.canvasRef.nativeElement.height;
  }

  /**
   * Update all game status properties from the game logic service
   */
  updateGameStatus(): void {
    const gameState: GameState = this.gameLogicService.getGameState();
    
    this.currentPlayer = this.gameLogicService.getCurrentPlayer();
    this.gamePhase = this.gameLogicService.getGamePhase();
    this.winner = this.gameLogicService.getWinner();
    this.errorMessage = this.gameLogicService.getError() || '';
    
    // Update game activity status
    this.isGameActive = !this.winner;

    //Manually trigger change detection
    this.cdr.detectChanges();
  }

  /**
   * Reset the game to its initial state
   */
  resetGame(): void {
    try {
      this.gameLogicService.resetGame();
      this.currentPlayer = '1';
      this.gamePhase = 'placement';
      this.errorMessage = '';
      this.winner = null;
      this.isGameActive = true;
      
      // Clear any existing error and ensure board is properly drawn
      setTimeout(() => {
        this.boardService.drawBoard();
        this.cdr.detectChanges();
      }, 50);
    } catch (error) {
      console.error('Error resetting game:', error);
      this.errorMessage = 'Failed to reset game. Please refresh the page.';
      this.cdr.detectChanges();
    }
  }

  /**
   * Start a new game (similar to reset but can be extended)
   */
  newGame(): void {
    this.resetGame();
    this.totalGames++;
    this.saveGameStats();
  }

  /**
   * Update game statistics when a game ends
   */
  private updateGameStats(): void {
    if (this.winner === 'playerOne') {
      this.playerOneWins++;
    } else if (this.winner === 'playerTwo') {
      this.playerTwoWins++;
    }
    this.totalGames++;
    this.saveGameStats();
  }

  /**
   * Save game statistics to localStorage
   */
  private saveGameStats(): void {
    try {
      const stats = {
        playerOneWins: this.playerOneWins,
        playerTwoWins: this.playerTwoWins,
        totalGames: this.totalGames,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem('morabaraba-stats', JSON.stringify(stats));
    } catch (error) {
      console.warn('Could not save game statistics to localStorage:', error);
    }
  }

  /**
   * Load game statistics from localStorage
   */
  private loadGameStats(): void {
    try {
      const savedStats = localStorage.getItem('morabaraba-stats');
      if (savedStats) {
        const stats = JSON.parse(savedStats);
        this.playerOneWins = stats.playerOneWins || 0;
        this.playerTwoWins = stats.playerTwoWins || 0;
        this.totalGames = stats.totalGames || 0;
      }
    } catch (error) {
      console.warn('Could not load game statistics from localStorage:', error);
    }
  }

  /**
   * Clear all game statistics
   */
  clearStats(): void {
    this.playerOneWins = 0;
    this.playerTwoWins = 0;
    this.totalGames = 0;
    localStorage.removeItem('morabaraba-stats');
  }

  /**
   * Get player color for display
   */
  getPlayerColor(playerNumber: number): string {
    return this.playerService.getPlayerColor(playerNumber);
  }

  /**
   * Get player name for display
   */
  getPlayerName(playerNumber: number): string {
    return this.playerService.getPlayerName(playerNumber);
  }

  /**
   * Get winner name for display
   */
  getWinnerName(): string {
    if (this.winner === 'playerOne') {
      return this.getPlayerName(1);
    } else if (this.winner === 'playerTwo') {
      return this.getPlayerName(2);
    }
    return '';
  }

   /**
   * Get game phase description for display
   */
  getGamePhaseDescription(): string {
    switch (this.gamePhase) {
      case 'placement':
        return 'Placement Phase: Click on intersections to place your pieces';
      case 'movement':
        return 'Movement Phase: Click on your piece to select it, then click on an adjacent empty intersection to move';
      default:
        return '';
    }
  }


   /**
   * Get current player display information
   */
  getCurrentPlayerInfo(): { name: string; color: string; description: string } {
    const playerNumber = parseInt(this.currentPlayer);
    return {
      name: this.getPlayerName(playerNumber),
      color: this.getPlayerColor(playerNumber),
      description: `Player ${playerNumber}'s turn (${this.gamePhase === 'placement' ? 'Place piece' : 'Move piece'})`
    };
  }

  /**
   * Check if it's the first game
   */
  isFirstGame(): boolean {
    return this.totalGames === 0;
  }

  /**
   * Calculate win percentages for statistics
   */
  getWinPercentages(): { playerOne: number; playerTwo: number } {
    if (this.totalGames === 0) {
      return { playerOne: 0, playerTwo: 0 };
    }
    
    return {
      playerOne: Math.round((this.playerOneWins / this.totalGames) * 100),
      playerTwo: Math.round((this.playerTwoWins / this.totalGames) * 100)
    };
  }

}