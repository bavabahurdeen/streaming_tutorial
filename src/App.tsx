import { lazy, Suspense } from "react"
import { Route,Routes } from "react-router-dom"


export default function App() {
  const ShakaPlayer = lazy(()=>import("@/pages/ShakaPlayer"))
  return (
    <Suspense fallback={<div>Loading...</div>}>
       <Routes>
        <Route path="/" element={<ShakaPlayer />} />
       </Routes>
  </Suspense>
  )
}
