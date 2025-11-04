import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser  } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass,faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router'

const Navbar = ({ authenticate, setAuthenticate }) => {
  const menuList = [
    '여성', 
    'Divided', 
    '남성', 
    '신생아/유아', 
    '아동',
    'H&M Home',
    'sale',
    '지속가능성'
  ];
  const search = (e) => {
    if(e.key === 'Enter') {      
      let keyword = e.target.value;
      console.log("keyword : ", keyword);
      navigate(`/?q=${keyword}`);
    }    
  }
  const navigate = useNavigate();
  const goToLogin = () => {
    navigate('/login');
  }

  const logout = () => {
    setAuthenticate(false);
    navigate('/');
  }
 
  return (
    <div>
        {authenticate ? (
          <div className='login-button' onClick={logout}>
            <FontAwesomeIcon icon={faArrowRightFromBracket} />
            로그아웃
          </div>
        ) : (
          <div className='login-button' onClick={goToLogin}>
            <FontAwesomeIcon icon={faUser} />
            로그인
          </div>
        )}
        
        <div className='nav-section'>
          <Link to="/"><img src="data:image/png;base64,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" alt="" /></Link>
       </div>
        <div className='menu-area'>          
            <ul className='menu-list'>
              {menuList.map(menu => <li>{menu}</li>)}
            </ul>       
            <div className='search-box'>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
              <input type="text" onKeyDown={(e) => search(e)} placeholder=''/>
            </div>   
        </div>
       
      
    </div>
  )
}

export default Navbar
