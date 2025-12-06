import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { STORE_CONFIG } from './constants';
import { setupListeners } from '@reduxjs/toolkit/query';
import type { TypedUseSelectorHook } from 'react-redux';

// Import reducers
// When you add reducers, import them like:
// import userReducer from './reducers/user';
import placeholderReducer from './reducers/placeholder';
import headerReducer from './reducers/header';
import pointsReducer from './reducers/points';
import pointTypesReducer from './reducers/pointTypes';
import confirmationDialogReducer from './reducers/confirmationDialog';
import authReducer from './reducers/auth';
import rewardsReducer from './reducers/rewards';
import missionsReducer from './reducers/missions';
import campaignsReducer from './reducers/campaigns';
import campaignGroupsReducer from './reducers/campaignGroups';

// Import RTK Query APIs (add your APIs here when needed)
// import { authApi } from './api/auth';
import { pointsApi } from './api/points/points';
import { pointTypesApi } from './api/pointTypes';
import { rewardsApi } from './api/rewards';
import { missionsApi } from './api/missions';
import { campaignsApi } from './api/campaigns';
import { userManagementApi } from './api/userManagement';
import { formBuilderApi } from './api/formBuilder';
import { mediaApi } from './api/media';
import { walletApi } from './api/wallet';
import { rewardCategoriesApi } from './api/rewardCategories';
import rewardCategoriesReducer from './reducers/rewardCategories';

// Combine reducers
const rootReducer = combineReducers({
  // Placeholder reducer - remove this when you add your first real reducer
  placeholder: placeholderReducer,
  // Header reducer
  header: headerReducer,
  // Points reducer
  points: pointsReducer,
  // Point types reducer
  pointTypes: pointTypesReducer,
  // Confirmation dialog reducer
  confirmationDialog: confirmationDialogReducer,
  // Auth reducer
  auth: authReducer,
  // Rewards reducer
  rewards: rewardsReducer,
  // Missions reducer
  missions: missionsReducer,
  // Campaigns reducer
  campaigns: campaignsReducer,
  // Campaign Groups reducer
  campaignGroups: campaignGroupsReducer,
  // reward category reducer
  rewardCategories: rewardCategoriesReducer,
  // Add your reducers here when you create them
  // Example:
  // user: userReducer,
  // RTK Query APIs
  [pointsApi.reducerPath]: pointsApi.reducer,
  [pointTypesApi.reducerPath]: pointTypesApi.reducer,
  [rewardsApi.reducerPath]: rewardsApi.reducer,
  [missionsApi.reducerPath]: missionsApi.reducer,
  [campaignsApi.reducerPath]: campaignsApi.reducer,
  [userManagementApi.reducerPath]: userManagementApi.reducer,
  [formBuilderApi.reducerPath]: formBuilderApi.reducer,
  [mediaApi.reducerPath]: mediaApi.reducer,
  [walletApi.reducerPath]: walletApi.reducer,
  [rewardCategoriesApi.reducerPath]: rewardCategoriesApi.reducer
});

// Check if we're in browser environment
const isBrowser = typeof window !== 'undefined';
const shouldDisablePersistence = process.env.NEXT_PUBLIC_DISABLE_REDUX_PERSIST === 'true';

// Store and persistor types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let persistor: any;

// Create store function
function makeStore() {
  // RTK Query middleware array (add your APIs here)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rtkQueryMiddleware: any[] = [
    pointsApi.middleware,
    pointTypesApi.middleware,
    rewardsApi.middleware,
    missionsApi.middleware,
    campaignsApi.middleware,
    userManagementApi.middleware,
    formBuilderApi.middleware,
    mediaApi.middleware,
    walletApi.middleware,
    rewardCategoriesApi.middleware
  ];
  // Example: rtkQueryMiddleware.push(authApi.middleware);

  if (isBrowser && !shouldDisablePersistence) {
    // Browser environment: use redux-persist
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { persistStore, persistReducer } = require('redux-persist');
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const storage = require('redux-persist/lib/storage').default;

      const persistConfig = {
        key: STORE_CONFIG.PERSIST_KEY,
        storage: storage,
        whitelist: STORE_CONFIG.PERSIST_WHITELIST,
        blacklist: ['confirmationDialog'], // Never persist confirmation dialog (contains non-serializable callbacks)
      };

      const persistedReducer = persistReducer(persistConfig, rootReducer);

      const configuredStore = configureStore({
        reducer: persistedReducer,
        middleware: (getDefaultMiddleware) =>
          getDefaultMiddleware({
            serializableCheck: {
              ignoredActions: [
                'persist/PERSIST',
                'persist/REHYDRATE',
                'persist/PURGE',
                'OPEN_CONFIRMATION_DIALOG', // Allow non-serializable callbacks in confirmation dialog
              ],
              ignoredActionPaths: [
                'payload.onConfirm',
                'payload.onCancel',
                'meta.baseQueryMeta.request', // Ignore Request object in RTK Query meta
                'meta.baseQueryMeta.response', // Ignore Response object in RTK Query meta
              ],
              ignoredPaths: [
                'confirmationDialog.onConfirm', // Ignore callback functions in confirmation dialog state
                'confirmationDialog.onCancel', // Ignore callback functions in confirmation dialog state
              ],
            },
          }).concat(...rtkQueryMiddleware),
      });
      persistor = persistStore(configuredStore, null, () => {
        if (isBrowser) {
          console.log('Redux store rehydration completed');
        }
      });

      setupListeners(configuredStore.dispatch);
      return configuredStore;
    } catch (error) {
      console.warn('Failed to setup redux-persist, using regular store:', error);
    }
  }
  // SSR or persistence disabled: use regular store
  const configuredStore = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [
            'OPEN_CONFIRMATION_DIALOG', // Allow non-serializable callbacks in confirmation dialog
          ],
          ignoredActionPaths: [
            'payload.onConfirm',
            'payload.onCancel',
            'meta.baseQueryMeta.request', // Ignore Request object in RTK Query meta
            'meta.baseQueryMeta.response', // Ignore Response object in RTK Query meta
          ],
          ignoredPaths: [
            'confirmationDialog.onConfirm', // Ignore callback functions in confirmation dialog state
            'confirmationDialog.onCancel', // Ignore callback functions in confirmation dialog state
          ],
        },
      }).concat(...rtkQueryMiddleware),
  });

  setupListeners(configuredStore.dispatch);
  return configuredStore;
}

// Initialize store
const store = makeStore();

export { store, persistor };

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks for use in components
export type UseAppDispatch = () => AppDispatch;
export type UseAppSelector = TypedUseSelectorHook<RootState>;
