import { HomeOutlined, PhoneOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { Outlet , Link , useLocation } from 'react-router-dom';
import 'antd/dist/reset.css'; 
import './Navbar.css';


const Header = () => {

  const location = useLocation();
  const pathToKey = {
    '/': 'h',
    '/contact': 'c',
    '/info': 'b',
  };
  const current = pathToKey[location.pathname] || '';

  return (<>
    <div id='fixNav'>
      <Menu selectedKeys={[current]} mode="horizontal"  style={{backgroundColor:'#6B7C61',fontSize:'16px'}}>
        <Menu.Item key="h" icon= {<HomeOutlined style={{color:'#F2F4EC',fontSize:'16px'}} />}>
        <Link to="/" style={{color:'#F2F4EC'}}>صفحه اصلی</Link>
        </Menu.Item>
        <Menu.Item key="c" icon= {<PhoneOutlined style={{color:'#F2F4EC',fontSize:'16px'}} />}>
          <Link to="/contact" style={{color:'#F2F4EC'}}>تماس با ما</Link>
        </Menu.Item>
        <Menu.Item key="b" icon= {<InfoCircleOutlined style={{color:'#F2F4EC',fontSize:'16px'}} />}>
          <Link to="/info" style={{color:'#F2F4EC'}}>درباره‌ی ما</Link>
        </Menu.Item>
      </Menu>
      <Outlet />
    </div>
  </>)
};
export default Header;