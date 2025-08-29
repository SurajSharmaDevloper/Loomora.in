import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Sales from './Pages/Sales'
import Nopage from './Pages/Nopage'
import Mens from './Pages/Mens'
import Womens  from './Pages/Womens'
import MyOrder from './Pages/MyOrder'
import MyCart from './Pages/MyCart'
import Whislist from './Pages/Whislist'
import Product from './components/Product'
import PackageTracking from './Pages/PackageTracking'
import Contact from './Pages/Contact'
import About from './Pages/About'
import GiftCard from './components/GiftCard'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'


function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path='/' element={<Home />}  />
          <Route path='/sales' element={<Sales/>}  />
          <Route path='/mens' element={<Mens/>}  />
          <Route path='/womens' element={<Womens/>}  />
          <Route path='/order' element={<MyOrder/>}  />
          <Route path='/cart' element={<MyCart/>}  />
          <Route path='whislist' element={<Whislist/>}  />
          <Route path='/product/:id' element={<Product/>}  />
          <Route path='/PackageTracking' element={<PackageTracking />}  />
          <Route path='/contact' element={<Contact />}  />
          <Route path='/about' element={<About />}  />
          <Route path='/giftcard' element={<GiftCard />}  />
          <Route path='/login' element={<Login/>}  />
          <Route path='/register' element={<SignUp/>}  />
          <Route path='*' element={<Nopage />}  />

        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
