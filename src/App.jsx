import './App.css'
import Account from './components/Account/Account'
import Explore from './components/Explore/Explore'
import Footer from './components/Footer/Footer'
import Counter from './components/Header/Counter'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
import Pricing from './components/Pricing/Pricing'
import Product from './components/Product/Product'

function App() {

  return (
    <>
    <Navbar/>
    <Header/>
    <Counter/>
    <Product/>
    <Account/>
    <Pricing/>
    <Explore/>
    <Footer/>
    </>
  )
}

export default App
