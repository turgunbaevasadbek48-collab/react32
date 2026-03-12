import get1 from '../../assets/get1.png';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import get4 from '../../assets/get4.png';
import get5 from '../../assets/get5.png';
import get6 from '../../assets/get6.png';
import get7 from '../../assets/get7.png';
import get8 from '../../assets/get8.png';
import get9 from '../../assets/get9.png';
import get10 from '../../assets/get10.png';
import get11 from '../../assets/get11.png';
import get12 from '../../assets/get12.png';
import get13 from '../../assets/get13.png';
import get14 from '../../assets/get14.png';
import get15 from '../../assets/get15.png';
import get16 from '../../assets/get16.png';
import './Varoq1.css';

const goBanner = (id) => {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
};
  
const Varoq1 = ({ header_list }) => {
  console.log(header_list);
  return (
    <div className='varoq1' id="s1">
      <div className='header'>
        {header_list.map((item, header) => {
          return (
            <header key={header}>
              <div className='header-div1'>
                <p>{item.p1}</p>
                <p>Deliver to 423651<span style={{color: 'black'}}>……</span>|<span style={{color: 'black'}}>……</span>
                Track your order<span style={{color: 'black'}}>……</span>|<span style={{color: 'black'}}>……</span>All Offers</p>
              </div>
              <div className='header-div2'>
                <img className='hea-div2-img1' src={get1} alt="" />
                <h2>{item.h2}</h2>
                <img className='hea-div2-img2' src={get3} alt="" />
                <input className='hea-div2-inp' type="text" placeholder='   Search...'/>
                <img className='hea-div2-img3' src={get2} alt="" />
              </div>
              <div className='header_div3'>
                <nav>
                  <ul className='hea_div3-ul'>
                    <li>
                      <button onClick={() => goBanner("s1")} className='hea_div3-btn1'>Groceries v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s2")} className='hea_div3-btn2'>Premium Fruits v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s3")} className='hea_div3-btn3'>Home & Kitchen v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s4")} className='hea_div3-btn4'>Fashion v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s5")} className='hea_div3-btn5'>Electronics v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s6")} className='hea_div3-btn6'>Beauty v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s7")} className='hea_div3-btn7'>Home Improvement v</button>
                    </li>
                    <li>
                      <button onClick={() => goBanner("s8")} className='hea_div3-btn8'>Sports, Toys & Luggage v</button>
                    </li>
                  </ul>
                </nav>
              </div>
            </header>
          )
        })}
      </div>
      <div className="div_1">
        <img className='div_1-img' src={get4} alt="" />
      </div>
      <div className='div-2'>
        <div className='div-2-1'>
          <img src={get5} alt="" />
          <div>
            <h4>Fasted Delivery</h4>
            <p>Delivery in 24/H</p>
          </div>
        </div>
        <div className='div-2-1'>
          <img src={get5} alt="" />
          <div>
            <h4>24 Hours Return</h4>
            <p>100% money guarantee</p>
          </div>
        </div>
        <div className='div-2-1'>
          <img src={get5} alt="" />
          <div>
            <h4>Secure Payment</h4>
            <p>Your money is safe</p>
          </div>
        </div>
        <div className='div-2-1'>
          <img src={get5} alt="" />
          <div>
            <h4>Support 24/7</h4>
            <p>Live contact/message</p>
          </div>
        </div>
      </div>
      <div className='div-3'>
        <h2>SHOP BY BRANDS</h2>
        <br />
        <div>
          <img src={get6} alt="" />
          <img src={get7} alt="" />
          <img src={get9} alt="" />
          <img src={get8} alt="" />
          <img src={get9} alt="" />
          <img src={get7} alt="" />
        </div>
      </div>
      <div className='div4'>
        <div className='div4-div'>
          <h2>TODAY'S DEALS OF THE DAY</h2>
          <div>
            <p className='div4-div-p1'>Deals ends in</p>
            <p className='div4-div-p2'>16d : 21h : 57m : 23s</p>
            <p className='div4-div-p2'>VIEW ALL</p>
          </div>
        </div>
        <br />
        <div className='div4-1'>
          <div className='div4-2'>
            <img src={get10} alt="" />
            <img src={get10} alt="" />
          </div>
          <div className='div4-3'>
            <img src={get10} alt="" />
            <img src={get10} alt="" />
          </div>
        </div>
      </div>
      <div className='div5'>
        <div className='div4-div'>
          <h2>Shop From<span style={{color: '#FCBD01'}}> Top CateGories</span></h2>
          <div>
            <p className='div4-div-p2'>VIEW ALL</p>
          </div>
        </div>
        <img src={get11} alt="" />
      </div>
      <div className='div6'>
        <div className='div4-div'>
          <h2>Top<span style={{color: '#FCBD01'}}> Electronics Brands</span></h2>
          <div>
            <p className='div4-div-p2'>VIEW ALL</p>
          </div>
        </div>
        <br />
        <div className='div6-1'>
          <img src={get12} alt="" />
          <img src={get13} alt="" />
          <img src={get14} alt="" />
        </div>
      </div>
      <div className='div7'>
        <div className='div4-div'>
          <h2>FREQUENTLY BOUGHT TOGETHER</h2>
          <div>
            <p className='div4-div-p2'>VIEW ALL</p>
          </div>
        </div>
        <img src={get15} alt="" />
      </div>
      <div className='div8'>
        <img src={get16} alt="" />
      </div>
    </div>
  );
};

export default Varoq1;