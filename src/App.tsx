import { useEffect } from 'react';
import { useBoardsStore } from './hooks/useBoards';
import { BoardSidebar } from './components/BoardSidebar';
import { WhiteboardCanvas } from './components/WhiteboardCanvas';
import { Header } from './components/Header';

function App() {
  const { loadBoards, isLoading } = useBoardsStore();

  useEffect(() => {
    loadBoards();
  }, [loadBoards]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
            D
          </div>
          <p className="text-gray-600 dark:text-gray-400">Loading DrawBoard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <BoardSidebar />
        <main className="flex-1 overflow-hidden">
          <WhiteboardCanvas />
        </main>
      </div>
    </div>
  );
}

export default App;
