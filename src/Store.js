import { configureStore , createSlice } from '@reduxjs/toolkit';

const amazingDiscountSlice = createSlice({
  name: 'ADiscount' ,
  initialState: { discount : [
    {id: 1,catgory: 'مدل ۱' ,title: 'ساعت هوشمند ورنا مدل فیک دوغوز هوشمند ورنا مدل فیک دوغوز آبادی ساعت هوشمند ورنا آبادی ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 2,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل ساعت ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 3,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 4,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 5,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 6,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 7,catgory:'مدل ۱',title: 'W49 Ultra ساعت هوشمند' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 8,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 9,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 10,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 11,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 12,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 13,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 14,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 15,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 16,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 17,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 18,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل فیک دوغوز آبادی W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 19,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل ساعت ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 20,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 21,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 22,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 23,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 24,catgory:'مدل ۱',title: 'W49 Ultra ساعت هوشمند' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 25,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 26,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 27,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 28,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 29,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 30,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 31,catgory:'مدل ۲',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch2.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 32,catgory:'مدل ۳',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch3.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 33,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    {id: 34,catgory:'مدل ۱',title: 'ساعت هوشمند ورنا مدل  W49 Ultra ساعت هوشمند ورنا مدل' , img: './../watch1.jpg' , lprice: '۹۹,۰۰۰,۰۰۰' , fprice: '۱۰۰,۰۰۰,۰۰۰'},
    
  ]}
})

const productSlice = createSlice({
  name: 'product' , 
  initialState: {
    productID: 0
  },
  reducers: {
    showProduct : (state , action) => {
      state.productID = action.payload.productID;
    } ,
  }
})
export const {showProduct} = productSlice.actions;

export const store = configureStore({reducer: {
  ADiscount : amazingDiscountSlice.reducer,
  product : productSlice.reducer,
}})