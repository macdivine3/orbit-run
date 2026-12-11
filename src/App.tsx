import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Landing from './pages/Landing'
import { Nav } from './components/Nav'
import { CartDrawer } from './components/CartDrawer'
import { CartProvider } from './lib/cart'

const Shop = lazy(() => import('./pages/Shop'))
const Product = lazy(() => import('./pages/Product'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Finish = lazy(() => import('./pages/Finish'))

function ScrollTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Shell() {
  const { pathname } = useLocation()
  const bare = pathname.startsWith('/checkout')
  return (
    <>
      {!bare && <Nav />}
      <Suspense fallback={<div className="mx-auto h-[70vh] max-w-[1320px] animate-pulse bg-tyvek-2" />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/finish" element={<Finish />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </Suspense>
      <CartDrawer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CartProvider>
          <ScrollTop />
          <Shell />
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
