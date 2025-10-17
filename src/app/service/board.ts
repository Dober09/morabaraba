import { Injectable } from '@angular/core';
// import { GridConfig, Point } from './point.models';
import { Point, GridConfig } from './point.model';

@Injectable({
  providedIn: 'root'
})
export class BoardService {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  
  private readonly gridConfig: GridConfig = {
    square: { x: 20, y: 20, w: 280, h: 280 },
    horizontal: { startX: 20, endX: 300, startY: 160, endY: 160 },
    vertical: { startX: 160, endX: 160, startY: 20, endY: 300 },
    diagonal: { startX: 20, endX: 300, startY: 20, endY: 300 },
    reversediagonal: { startX: 20, endX: 300, startY: 300, endY: 20 }
  };

  private readonly points: Point[] = [
    { x: 20, y: 20 },
    { x: 20, y: 160 },
    { x: 20, y: 300 },
    { x: 160, y: 20 },
    { x: 160, y: 160 },
    { x: 160, y: 300 },
    { x: 300, y: 20 },
    { x: 300, y: 160 },
    { x: 300, y: 300 }
  ];

  constructor() {}

  initialize(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = this.canvas.getContext('2d') as CanvasRenderingContext2D;
    this.drawBoard();
  }

  drawBoard(): void {
    this.clearCanvas();
    this.drawSquare();
    this.drawLines();
    this.drawIntersectionPoints();
  }

  private clearCanvas(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = '#f8f3e6af';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawSquare(): void {
    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(
      this.gridConfig.square.x,
      this.gridConfig.square.y,
      this.gridConfig.square.w,
      this.gridConfig.square.h
    );
  }

  private drawLines(): void {
    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 2;

    // Horizontal line
    this.drawLine(
      this.gridConfig.horizontal.startX,
      this.gridConfig.horizontal.startY,
      this.gridConfig.horizontal.endX,
      this.gridConfig.horizontal.endY
    );

    // Vertical line
    this.drawLine(
      this.gridConfig.vertical.startX,
      this.gridConfig.vertical.startY,
      this.gridConfig.vertical.endX,
      this.gridConfig.vertical.endY
    );

    // Diagonal lines
    this.drawLine(
      this.gridConfig.diagonal.startX,
      this.gridConfig.diagonal.startY,
      this.gridConfig.diagonal.endX,
      this.gridConfig.diagonal.endY
    );

    this.drawLine(
      this.gridConfig.reversediagonal.startX,
      this.gridConfig.reversediagonal.startY,
      this.gridConfig.reversediagonal.endX,
      this.gridConfig.reversediagonal.endY
    );
  }

  private drawLine(startX: number, startY: number, endX: number, endY: number): void {
    this.ctx.beginPath();
    this.ctx.moveTo(startX, startY);
    this.ctx.lineTo(endX, endY);
    this.ctx.stroke();
  }

  private drawIntersectionPoints(): void {
    const pointRadius = 3;
    
    this.points.forEach(point => {
      this.ctx.fillStyle = '#333';
      this.ctx.beginPath();
      this.ctx.arc(point.x, point.y, pointRadius, 0, Math.PI * 2);
      this.ctx.fill();

      // Draw X mark
      this.ctx.strokeStyle = '#333';
      this.ctx.lineWidth = 1;
      const markSize = pointRadius * 2;

      this.ctx.beginPath();
      this.ctx.moveTo(point.x - markSize, point.y - markSize);
      this.ctx.lineTo(point.x + markSize, point.y + markSize);
      this.ctx.stroke();

      this.ctx.beginPath();
      this.ctx.moveTo(point.x + markSize, point.y - markSize);
      this.ctx.lineTo(point.x - markSize, point.y + markSize);
      this.ctx.stroke();
    });
  }

  drawPlayerPiece(x: number, y: number, color: string): void {
    const radius = 15;
    
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2, true);
    this.ctx.fillStyle = color;
    this.ctx.fill();
    
    // Add a border for better visibility
    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  clearPlayerPiece(x: number, y: number): void {
    const radius = 20;
    
    this.ctx.clearRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  getPoints(): Point[] {
    return [...this.points];
  }

  getIntersectionAtPosition(mx: number, my: number, boundary: number = 30): Point | null {
    for (const point of this.points) {
      if ((point.x + boundary > mx && point.x - boundary < mx) && 
          (point.y + boundary > my && point.y - boundary < my)) {
        return point;
      }
    }
    return null;
  }

  resizeCanvas(width: number, height: number): void {
    this.canvas.width = width;
    this.canvas.height = height;
    this.drawBoard();
  }

   // Alternative method: Highlight selected piece instead of clearing it
  // highlightSelectedPiece(x: number, y: number): void {
  //   const radius = 15;
    
  //   // Draw a highlighted version of the piece
  //   this.ctx.beginPath();
  //   this.ctx.arc(x, y, radius, 0, Math.PI * 2, true);
  //   this.ctx.fillStyle = 'rgba(255, 255, 0, 0.3)'; // Semi-transparent yellow
  //   this.ctx.fill();
  //   this.ctx.strokeStyle = '#FFD700'; // Gold border
  //   this.ctx.lineWidth = 2;
  //   this.ctx.stroke();
  // }
}