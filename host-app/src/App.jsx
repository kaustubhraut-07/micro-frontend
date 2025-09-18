import React, { Suspense } from 'react'

const RemoteButton = React.lazy(() => import("remoteApp/Button"))

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Host App</h1>
      <Suspense fallback={<p>Loading remote button...</p>}>
        <RemoteButton />
      </Suspense>
    </div>
  )
}

export default App
