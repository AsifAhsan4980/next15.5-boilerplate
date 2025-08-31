'use client'

// React Imports
import type { ReactNode } from 'react'

import { PersistGate } from 'redux-persist/integration/react'

// Third-party Imports
import { Provider } from 'react-redux'

import { Amplify } from 'aws-amplify'

import store, { persistor } from '@/redux-store'

import awsExports from '@/aws-exports'

// ✅ Configure Amplify
Amplify.configure(awsExports)

// import { store } from '@/redux-store'

const ReduxProvider = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>{children}</PersistGate>
    </Provider>
  )
}

export default ReduxProvider
