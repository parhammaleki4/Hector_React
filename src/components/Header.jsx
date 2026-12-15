import './Header.css';
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (<>
    <div style={{ position:'fixed', backgroundColor:'rgb(255, 255, 255)', zIndex: 1000, top: 0,width:'100%',maxWidth:'1440px'}}> 
      <div id="line1">
        <div style={{display:'flex',alignItems:'center',width:'40%'}}>
          <FaSearch style={{position:'absolute',right:'32px',color:'rgb(161, 163, 168)'}}/>
          <input type="search" class="search"/>
        </div>
        <div style={{display:'flex',alignItems:'center'}}>
          <img src="./../../NameLogoBlack.png" alt="namelogo" id='namelogo'/>
          <img src="./../../LogoBlack.png" alt="logo" id='logo'/>
        </div>
      </div>
    </div>
  </>);
}
 
export default Header;