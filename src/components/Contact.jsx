import './Contact.css';
import { FaTelegram, FaWhatsapp, FaPhone, FaMessage } from "react-icons/fa6";

const Contact = () => {
  return ( 
    <div id="white">
      <div id='block'>
        <h3>تماس با فروشگاه هکتور</h3>
        <p>ما همیشه برای پاسخگویی به شما آماده‌ایم | ۲۴ ساعته، ۷ روز هفته</p>
        <p>از هر طریقی با ما در ارتباط باشید</p>
        
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div id='contactss'>
            <a href="https://t.me/parhvm4" id="telegram">
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:'19px',marginBottom:'3px'}}>Telegram</div>
                <div style={{fontSize:'11px'}}>DM Us Now</div>
              </div>
              <FaTelegram size='30px'/>
            </a>
            <a href="https://wa.me/YOUR_PHONE_NUMBER?text=URL_ENCODED_MESSAGE" id="whatsapp">
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:'19px',marginBottom:'3px'}}>WhatsApp</div>
                <div style={{fontSize:'11px'}}>DM Us Now</div>
              </div>
              <FaWhatsapp size='35px'/>
            </a>
            <a href="tel:+989036256264" id="phone">
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:'20px',marginBottom:'3px'}}>Phone</div>
                <div style={{fontSize:'11px'}}>Call Us Now</div>
              </div>
              <FaPhone size='29px'/>
            </a>
            <a href="sms:+989036256264" id="sms">
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:'20px',marginBottom:'3px'}}>SMS</div>
                <div style={{fontSize:'11px'}}>Text Us Now</div>
              </div>
              <FaMessage size='29px'/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
 
export default Contact;