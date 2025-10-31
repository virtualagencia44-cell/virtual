import React, { useState, useMemo, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import BettingPage from './components/BettingPage';
import ReportsPage from './components/ReportsPage';
import ResultsPage from './components/ResultsPage';
import { useClock } from './hooks/useClock';
import { formatFullDate } from './utils/formatters';
import { DRAW_TIMES, BASE_DRAW_NUMBER } from './constants';

type View = 'betting' | 'reports' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<View>('betting');
  const currentTime = useClock();

  const currentDraw = useMemo(() => {
    const now = currentTime;
    const timeString = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    
    const nextDraw = DRAW_TIMES.find(draw => draw.time > timeString);
    
    if (nextDraw) {
        const drawIndex = DRAW_TIMES.findIndex(d => d.time === nextDraw.time);
        return {
            name: nextDraw.name,
            number: BASE_DRAW_NUMBER + drawIndex,
            isFinished: false,
        };
    }
    
    const lastDraw = DRAW_TIMES[DRAW_TIMES.length - 1];
    const lastDrawIndex = DRAW_TIMES.length - 1;
    return {
        name: `Sorteos Finalizados`,
        number: BASE_DRAW_NUMBER + lastDrawIndex,
        isFinished: true,
    };
  }, [currentTime]);

  useEffect(() => {
    if (currentDraw) {
      document.title = `Quiniela - Sorteo N° ${currentDraw.number} (${currentDraw.name})`;
    } else {
      document.title = 'Quiniela Argentina Terminal';
    }
  }, [currentDraw]);


  const Header: React.FC = () => (
    <header className="bg-blue-900 text-white shadow-md print:hidden">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Agencia de Quiniela</h1>
        </div>
        <div className="text-center text-yellow-300">
            <p className="font-semibold">{currentDraw.isFinished ? 'Jornada Finalizada' : 'PRÓXIMO SORTEO'}</p>
            <p className="text-sm">{currentDraw.name} - N° {currentDraw.number}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-lg">{currentTime.toLocaleTimeString()}</p>
          <p className="text-sm text-blue-300">{formatFullDate(currentTime)}</p>
        </div>
      </div>
      <nav className="bg-blue-800">
        <div className="container mx-auto px-4 flex">
          <button
            onClick={() => setView('betting')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${view === 'betting' ? 'bg-blue-600 text-white' : 'text-blue-200 hover:bg-blue-700'}`}
          >
            Carga de Apuestas
          </button>
          <button
            onClick={() => setView('reports')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${view === 'reports' ? 'bg-blue-600 text-white' : 'text-blue-200 hover:bg-blue-700'}`}
          >
            Reportes y Caja
          </button>
          <button
            onClick={() => setView('results')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${view === 'results' ? 'bg-blue-600 text-white' : 'text-blue-200 hover:bg-blue-700'}`}
          >
            Resultados
          </button>
        </div>
      </nav>
    </header>
  );

  const renderView = () => {
    switch (view) {
      case 'betting':
        return <BettingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'results':
        return <ResultsPage />;
      default:
        return <BettingPage />;
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-100 font-sans">
        <Header />
        <main className="container mx-auto p-2 md:p-4">
          {renderView()}
        </main>
      </div>
    </AppProvider>
  );
};

export default App;