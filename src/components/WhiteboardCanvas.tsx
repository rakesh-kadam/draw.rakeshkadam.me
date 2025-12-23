import { Excalidraw } from '@excalidraw/excalidraw';
import { useBoardsStore } from '../hooks/useBoards';
import { useAutoSave } from '../hooks/useAutoSave';
import { useThemeStore } from '../hooks/useTheme';

export function WhiteboardCanvas() {
  const { currentBoard, updateCurrentBoard } = useBoardsStore();
  const effectiveTheme = useThemeStore((state) => state.effectiveTheme);

  // Auto-save with debouncing
  const handleSave = useAutoSave({
    onSave: (elements, appState, files) => {
      updateCurrentBoard(elements, appState, files);
    },
    interval: 5000,
  });

  const handleChange = (elements: any, appState: any, files: any) => {
    handleSave(elements, appState, files);
  };

  if (!currentBoard) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-gray-500 dark:text-gray-400">Loading board...</div>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <Excalidraw
        initialData={{
          elements: currentBoard.elements as any,
          appState: currentBoard.appState,
          scrollToContent: true,
        }}
        onChange={handleChange}
        theme={effectiveTheme}
      />
    </div>
  );
}
