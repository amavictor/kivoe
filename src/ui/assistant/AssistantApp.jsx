import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { StartAnimation, Assistant } from "../components";
import { setSettings } from "../redux/reducers/settingsReducer";

function AssistantApp() {
  const dispatch = useDispatch();

  // Sync settings from main window via localStorage changes
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === 'persist:root' && event.newValue) {
        try {
          const persistedState = JSON.parse(event.newValue);
          if (persistedState.settings) {
            const settings = JSON.parse(persistedState.settings);
            dispatch(setSettings(settings));
          }
        } catch (error) {
          console.error('[AssistantApp] Error syncing settings:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [dispatch]);

  console.log("mounted")
  return (
    <>
      <Assistant/>
      <StartAnimation/>
    </>
  );
}

export default AssistantApp;
