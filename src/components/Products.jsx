import { useSelector } from 'react-redux';
import { useState } from "react";
import ReactPaginate from "react-paginate";
import { Link } from 'react-router-dom';

import './Products.css'

const ITEMS_PER_PAGE = 10;


const Products = () => {

  const selector = useSelector((state)=> state.ADiscount)
  let discount = selector.discount;

    const [catgory,setCatgory] = useState('');
    let catgorylist = discount.filter((i)=> i.catgory === catgory)
  
    const handleCatgory = (x) => {
      if(catgory == x){
        setCatgory('')
        window.scrollTo(0, 0);
      } else {
        setCatgory(x)
        setCurrentPage1(0);
        window.scrollTo(0, 0);
      }
    }
  

  const [currentPage, setCurrentPage] = useState(0);
  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
    window.scrollTo(0, 0);
  };
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentItems = discount.slice(offset, offset + ITEMS_PER_PAGE);
  const pageCount = Math.ceil(discount.length / ITEMS_PER_PAGE);


  const [currentPage1, setCurrentPage1] = useState(0);
  const handlePageClick1 = (event) => {
    setCurrentPage1(event.selected);
    window.scrollTo(0, 0);
  };
  const offset1 = currentPage1 * ITEMS_PER_PAGE;
  const currentItems1 = catgorylist.slice(offset1, offset1 + ITEMS_PER_PAGE);
  const pageCount1 = Math.ceil(catgorylist.length / ITEMS_PER_PAGE);

  return (<>
    <div id='mainproducts'>
      <div id='catgorys'>
        <div style={{backgroundColor: catgory===''?'#A7B194':'white'}} id='catgory' onClick={()=>{handleCatgory('')}}>همه</div>
        <div style={{backgroundColor: catgory==='مدل ۱'?'#A7B194':'white'}} id='catgory' onClick={()=>{handleCatgory('مدل ۱')}}>مدل ۱</div>
        <div style={{backgroundColor: catgory==='مدل ۲'?'#A7B194':'white'}} id='catgory' onClick={()=>{handleCatgory('مدل ۲')}}>مدل ۲</div>
        <div style={{backgroundColor: catgory==='مدل ۳'?'#A7B194':'white'}} id='catgory' onClick={()=>{handleCatgory('مدل ۳')}}>مدل ۳</div>
      </div>
      {catgory == '' ? (
        <div>
          <div style={{display:'flex',justifyContent:'center'}}>
            <div id='body1' className="grid grid-cols-4 gap-4">
              {currentItems.map((rec, index) => (
                <div>
                  <Link to={`/product/${rec.id}`} style={{textDecoration:'none',color:'black'}}>
                    <div id='product' className="border p-2 rounded card">
                      <img src={rec.img} id='imgProduct'/>
                      <div style={{width:'100%'}}>
                        <div id='titleProduct'>{rec.title}</div>
                        <div id='priceProduct'>{rec.fprice} تومان</div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div> 
          </div>
          <ReactPaginate
              previousLabel="قبلی"
              nextLabel="بعدی"
              breakLabel="..."
              pageCount={pageCount}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              forcePage={currentPage}
              onPageChange={handlePageClick}
              containerClassName="pagination"
              activeClassName="active"
              previousClassName="page-button"
              nextClassName="page-button"
              pageClassName="page-button"
              breakClassName="page-button"
            />
        </div>
      ):(
        <div>
          <div style={{display:'flex',justifyContent:'center'}}>
            <div id='body1' className="grid grid-cols-4 gap-4">
              {currentItems1.map((rec, index) => (
                <div>
                  <Link to={`/product/${rec.id}`} style={{textDecoration:'none',color:'black'}}>
                    <div id='product' className="border p-2 rounded card">
                      <img src={rec.img} id='imgProduct'/>
                      <div style={{width:'100%'}}>
                        <div id='titleProduct'>{rec.title}</div>
                        <div id='priceProduct'>{rec.fprice} تومان</div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div> 
          </div>
          <ReactPaginate
              previousLabel="قبلی"
              nextLabel="بعدی"
              breakLabel="..."
              pageCount={pageCount1}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              forcePage={currentPage1}
              onPageChange={handlePageClick1}
              containerClassName="pagination"
              activeClassName="active"
              previousClassName="page-button"
              nextClassName="page-button"
              pageClassName="page-button"
              breakClassName="page-button"
            />
        </div>
      )}
    </div>
  </>);
}
 
export default Products;