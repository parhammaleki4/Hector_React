import { useSelector } from 'react-redux';
import { useParams } from "react-router-dom";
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
          <div>{rec.title}</div>
          <div>{rec.fprice} تومان</div>
        </div>
      </div>
    ))}

  </div>);
}
 
export default Product;

