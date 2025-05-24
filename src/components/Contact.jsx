import './Contact.css';
import {  } from '@ant-design/icons';
import { FaTelegram , FaWhatsapp} from "react-icons/fa";


const Contact = () => {
  return ( <div id="white">
    <div id='block'>
      <h3 id='title'>تماس با فروشگاه هکتور</h3>
      <div style={{margin:'50px'}}>
        <a href="https://t.me/parhvm4" id="telegram">
          Telegram
        </a>
          <FaTelegram />
          <FaWhatsapp />
      </div>
    </div>
  </div> );
}
 
export default Contact;