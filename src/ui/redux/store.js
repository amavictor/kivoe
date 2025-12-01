import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import { createLogger } from "redux-logger";
import storage from "redux-persist/lib/storage";
import settingsReducer from "./reducers/settingsReducer";
import assistantReducer from "./reducers/assistantReducer";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["settings"],
};

const rootReducer = combineReducers({
  settings: settingsReducer,
  assistant: assistantReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

let middleware = [];

if (import.meta.env.DEV) {
  const logger = createLogger({
    collapsed: true,
    duration: true,
    level: "warn",
    colors: {
      title: () => "#139BFE",
      prevState: () => "#1C5FAF",
      action: () => "#149945",
      nextState: () => "#A47104",
    },
  });
  middleware = [...middleware, logger];
}

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(middleware),
});

export const persistor = persistStore(store);
