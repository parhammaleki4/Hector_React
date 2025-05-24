import { HomeOutlined, AppstoreOutlined, PhoneOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import 'antd/dist/reset.css'; 
import './Navbar.css';


const Header = () => {
  const [current, setCurrent] = useState('h');
  const onClick = (e) => {
    console.log('click ', e);
    setCurrent(e.key);
  };
  return (<>
    <div id='fixNav'>
      <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal"  style={{backgroundColor:'#6B7C61'}}>
        <Menu.Item key="h" icon= {<HomeOutlined style={{color:'#F2F4EC'}} />}>
        <Link to="/" style={{color:'#F2F4EC'}}>صفحه اصلی</Link>
        </Menu.Item>
        <Menu.Item key="c" icon= {<PhoneOutlined style={{color:'#F2F4EC'}} />}>
          <Link to="/contact" style={{color:'#F2F4EC'}}>تماس با ما</Link>
        </Menu.Item>
      </Menu>
      <Outlet />
    </div>
  </>)
};
export default Header;