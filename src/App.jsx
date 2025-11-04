import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Link, useNavigate } from 'react-router'
import ProductAll from './page/ProductAll'
import Login from './page/Login'
import Navbar from './component/Navbar'
import PrivateRoute from './route/PrivateRoute';

// 1. 전체상품페이지, 로그인, 상품상세페이지
// 1-1. 네비게이션바

// 2. 전체 상품페이지에서는 전체상품을 볼 수 있다.
// 3. 로그인 버튼을 누르면 로그인 페이지로
// 4. 상품 디테일을 눌렀으나, 로그인이 안된 경우 로그인 페이지로
// 5. 로그인이 된 경우, 상품 디테일 페이지로 이동
// 6. 로그아웃 버튼을 누르면 로그아웃
// 7. 로그인을 하면 로그인 버튼이 보이고 로그아웃을 하면 로그인 버튼이 보인다.
// 8. 상품을 검색할 수 있다.

// 진도 : 

function App() {

  const [authenticate, setAuthenticate] = useState(false);//true 로그인, false 로그아웃
  useEffect(() => {
    console.log("authenticate : ", authenticate);
  }, [authenticate])
  

  return (
    <div>
      <Navbar authenticate={authenticate} setAuthenticate={setAuthenticate} />
      <Routes>
        <Route path="/" element={<ProductAll />} />
        <Route path="/login" element={<Login setAuthenticate={setAuthenticate} />} />
        <Route path="/product/:id" element={<PrivateRoute authenticate={authenticate} />} />
      </Routes>
    </div>
  )
}

export default App
