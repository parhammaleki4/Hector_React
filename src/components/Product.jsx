import { useSelector } from 'react-redux';
import { useParams } from "react-router-dom";
import { FaTelegram , FaWhatsapp ,FaPhone ,FaMessage} from "react-icons/fa6";
import './Product.css';


const Product = () => {

  const { id } = useParams();
  const selector = useSelector((state)=> state.ADiscount)
  let product = selector.discount;
  product = product.filter((i)=> i.id == id)


  return (<div id="whitee">

    {product.map((rec) => (
      <div id='blocks'>
        <div>
          <img src={rec.img} id='produimg'/>
        </div>
        <div id='produdata'>
          <h3>{rec.title}</h3>
          <div style={{textAlign:'left'}}>{rec.fprice} تومان</div>
        </div>
        <div id='contactss'>
          <a href="https://t.me/parhvm4" id="telegram">
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:'19px',marginBottom:'3px'}}>Telegram</div>
              <div style={{fontSize:'11px'}}>DM Us Now</div>
            </div>
            <FaTelegram size='30px'/>
          </a>
          <a href="https://wa.me/" id="whatsapp">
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
    ))}

  </div>);
}
 
export default Product;

