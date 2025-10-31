import { Lottery, DrawTime, WinningNumber } from './types';

export const LOTTERIES: Lottery[] = [
  { id: 'NAC', name: 'Nacional' },
  { id: 'PRO', name: 'Provincia' },
  { id: 'CHA', name: 'Chaco' },
  { id: 'NQN', name: 'Neuquén' },
  { id: 'RIO', name: 'Río Negro' },
  { id: 'SAN', name: 'Santiago' },
  { id: 'JUJ', name: 'Jujuy' },
  { id: 'FOR', name: 'Formosa' },
  { id: 'MZA', name: 'Mendoza' },
  { id: 'CTE', name: 'Corrientes' },
  { id: 'SFE', name: 'Santa Fe' },
  { id: 'COR', name: 'Córdoba' },
  { id: 'MIS', name: 'Misiones' },
  { id: 'TUC', name: 'Tucumán' },
  { id: 'SAL', name: 'Salta' },
  { id: 'ORO', name: 'Oro' },
];

export const DRAW_TIMES: DrawTime[] = [
  { time: '10:15', name: 'La Previa' },
  { time: '12:00', name: 'La Primera' },
  { time: '15:00', name: 'Matutina' },
  { time: '18:00', name: 'Vespertina' },
  { time: '21:00', name: 'Nocturna' },
];

export const BASE_DRAW_NUMBER = 51594;

const generateWinners = (lotteryId: string, drawTime: string, date: string): WinningNumber[] => {
    const winners: WinningNumber[] = [];
    for (let i = 1; i <= 20; i++) {
        const number = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        winners.push({
            lotteryId,
            drawTime,
            date,
            position: i,
            number: number,
        });
    }
    return winners;
};

export const generateDynamicWinningNumbers = (now: Date): WinningNumber[] => {
    const allWinners: WinningNumber[] = [];
    const dateString = now.toISOString().split('T')[0];
    const currentTimeString = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    DRAW_TIMES.forEach(draw => {
        // If the draw time has passed for today, generate mock results
        if (currentTimeString >= draw.time) {
            // Generate results for a few key lotteries to simulate them coming in
            allWinners.push(...generateWinners('NAC', draw.time, dateString));
            allWinners.push(...generateWinners('PRO', draw.time, dateString));
             if (draw.time >= '15:00') {
                 allWinners.push(...generateWinners('SFE', draw.time, dateString));
            }
        }
    });

    return allWinners;
};