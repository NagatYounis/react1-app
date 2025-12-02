
import './App.css';
import HeaderTop from './component/Navs/Nav';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import Register from './pages/Regisrter/Register'
import Password from './pages/Password/Password';
import Header from './component/Navs/Header';
//import Filter from './component/FilterResult/Filter';
import MainPage from './pages/MainPage/MainPage';
import Product from './component/Products/Product';
import {products}  from '../src/data';
import Cart from './pages/Cart';
function App() {
 return(

  <BrowserRouter>
<Header/>
    <Routes>
    <Route path='/' element={<MainPage/>}/>
    <Route path='/product' element={<Product  products={products}/>} />
    <Route path='/cart' element={<Cart/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/resetpassword' element={<Password/>}/>
    
   
    </Routes>
  </BrowserRouter>
  )
   
  ;
}

export default App;
