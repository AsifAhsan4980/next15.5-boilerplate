import { configureStore, combineReducers } from '@reduxjs/toolkit'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web
import { persistReducer, persistStore } from 'redux-persist'

import userReducer from './slices/userSlice'
import menuPermissionReducer from './slices/menuPermissionSlice'
import allUsersReducer from '@/redux-store/slices/AllUserReducer'
import agencyMamanementSlice from '@/redux-store/slices/AgencyMamanementSlice'
import menuListReducer from './slices/menuListSlice'
import resellerManagementSlice from '@/redux-store/slices/ResllerManagementSilce'
import menuGroupReducer from '@/redux-store/slices/menuGroupSlice'
import notificationReducer from '@/redux-store/slices/notificationSlice'
import hostManagementReducer from '@/redux-store/slices/hostManagementSlice'
import basicConfigReducer from '@/redux-store/slices/basicSettingManagement'
import giftManagementReducer from '@/redux-store/slices/giftManageMentSlice'
import topBroadcasterSlice from '@/redux-store/slices/topBroadcasterSlice'
import countryReducer from '@/redux-store/slices/countrySlice'
import countryStateReduce from '@/redux-store/slices/countryStateSlice'
import languagesReducer from '@/redux-store/slices/LanguageSilce'
import roomContentsReducer from '@/redux-store/slices/RoomContentSlice'
import liveThemeReducer from '@/redux-store/slices/LiveThemeSlice'
import liveThemeContentReducer from '@/redux-store/slices/LiveThemeContentSlice'
import diamondPackageManagementReducer from '@/redux-store/slices/diamondPackageManagementSlice'
import hashTagSlice from '@/redux-store/slices/HashTagSlice'
import priceConfiurationSlice from '@/redux-store/slices/PriceConfigurationSlice'
import maintenanceConfigSlice from '@/redux-store/slices/MaintenanceSlice'
import BasicAssetReducer from '@/redux-store/slices/basicAssetSlice'
import ItemStoreSlice from '@/redux-store/slices/itemStoreManagementSlice'
import diamondSaleSlice from './slices/diamondSaleSlice'
import itemSaleSlice from './slices/itemSaleSLice'
import vipItemSaleSlice from './slices/vipItemSalesSlice'
import vipTypesSlice from '@/redux-store/slices/vipTypesSlice'
import vipItemSlice from '@/redux-store/slices/vipItemsSlice'
import userRewardConfigSlice from '@/redux-store/slices/userRewardConfigSlice'
import diamondSaleRequestSlice from '@/redux-store/slices/diamondSaleRequestSlice'
import stickerSliceManagement from '@/redux-store/slices/stickerSliceManagement'
import agencyEarningConfigSlice from '@/redux-store/slices/agencyEarningConfigSlice'
import hostEarningHistorySlice from '@/redux-store/slices/hostEarningHistorySlice'
import reportManagementSlice from '@/redux-store/slices/reportManagementSlice'
import liveBeautySlice from '@/redux-store/slices/liveBeautySlice'



// Config for persisting the 'user' slice
const userPersistConfig = {
  key: 'user',
  storage
}

const rootReducer = combineReducers({
  user: persistReducer(userPersistConfig, userReducer),
  allUsers: allUsersReducer,
  menuPermission: menuPermissionReducer,
  agency: agencyMamanementSlice,
  menuList: menuListReducer,
  notification: notificationReducer,
  reseller: resellerManagementSlice,
  menuGroup: menuGroupReducer,
  host: hostManagementReducer,
  basicSetting: basicConfigReducer,
  gifts: giftManagementReducer,
  roomContents: roomContentsReducer,
  liveTheme: liveThemeReducer,
  liveThemeContent: liveThemeContentReducer,
  diamondPackages: diamondPackageManagementReducer,
  hashTag: hashTagSlice,
  priceConfiuration: priceConfiurationSlice,
  maintenanceConfig: maintenanceConfigSlice,
  basicAssets: BasicAssetReducer,
  topBroadcaster: topBroadcasterSlice,
  country: countryReducer,
  countryState: countryStateReduce,
  itemStore: ItemStoreSlice,
  languages: languagesReducer,
  diamondSale: diamondSaleSlice,
  itemSale: itemSaleSlice,
  vipItemSale: vipItemSaleSlice,
  vipTypes: vipTypesSlice,
  vipItems: vipItemSlice,
  userRewardConfigs: userRewardConfigSlice,
  resellerDiamondRequest: diamondSaleRequestSlice,
  stickers: stickerSliceManagement,
  agencyEarningConfigs: agencyEarningConfigSlice,
  giftSends: hostEarningHistorySlice,
  complains: reportManagementSlice,
  liveBeauty: liveBeautySlice
})

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false // Required for redux-persist
    })
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const persistor = persistStore(store)

export default store
