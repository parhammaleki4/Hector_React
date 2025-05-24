import { HomeOutlined, PhoneOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { Outlet , Link , useLocation } from 'react-router-dom';
import 'antd/dist/reset.css'; 
import './Navbar.css';


const Header = () => {

  const location = useLocation();
  const pathToKey = {
    '/': 'h',
    '/contact': 'c',
  };
  const current = pathToKey[location.pathname] || '';

  return (<>
    <div id='fixNav'>
      <Menu selectedKeys={[current]} mode="horizontal"  style={{backgroundColor:'#6B7C61'}}>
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