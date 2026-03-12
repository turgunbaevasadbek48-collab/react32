import get1 from '../../assets/get1.png';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import get16 from '../../assets/get16.png';
import get17 from '../../assets/get17.png';
import get19 from '../../assets/get19.png';
import get20 from '../../assets/get20.png';
import get21 from '../../assets/get21.png';
import get24 from '../../assets/get24.png';
import './Varoq4.css';

const goBanner = (id) => {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
};

const Varoq4 = ({ header_list }) => {
  console.log(header_list);
  return (
    <div className='varoq_2' id="s4">
      <div className='header_'>
        {header_list.map((item, header) => {
          return (
            <header key={header}>
              <div className='header_div1'>
                <p>{item.p1}</p>
                <p>Deliver to 423651<span style={{color: 'black'}}>……</span>|<span style={{color: 'black'}}>……</span>
                  Track your order<span style={{color: 'black'}}>……</span>|<span style={{color: 'black'}}>……</span>All Offers</p>
              </div>
              <div className='header_div2'>
                <img className='hea_div2-img1' src={get1} alt="" />
                <h2>{item.h2}</h2>
                <img className='hea_div2-img2' src={get3} alt="" />
                <input className='hea_div2-inp' type="text" placeholder='   Search...'/>
                <img className='hea_div2-img3' src={get2} alt="" />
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
      <p className='div1-2-p1'>Home → Shop → Shop Grid → Electronics Devices → <span style={{color: '#00AEEF'}}>Macbook Pro</span></p>
      <div className='div-1'>
        <div className='div-1-1'>
          <img className='div-1-1-1' src={get24} alt="" />
          <img className='div-1-1-2' src={get19} alt="" />
        </div>
        <div className='div-1-2'>
          <br />
          <p>⭐⭐⭐⭐⭐ 4.7 Star Rating <span style={{color: '#5F6C72'}}>(21,671 User feedback)</span></p>
          <br />
          <h2>2020 Apple MacBook Pro with Apple M1 Chip (13-inch, 8GB RAM, 256GB SSD Storage) - Space Gray</h2>
          <br />
          <div className='div-1-2-div1'>
            <p><span style={{color: '#5F6C72'}}>Sku:</span> A264671 <br /><br /><span style={{color: '#5F6C72'}}>Brand:</span> Apple</p>
            <p><span style={{color: '#5F6C72'}}>Availability:</span><span style={{color: '#2EB100'}}> In Stock</span><br /><br /><span style={{color: '#5F6C72'}}>Category:</span> Electronics Devices</p>
          </div>
          <br />
          <h3><span style={{color: '#2EB100', padding: 5,}}>Rs 125000</span><span style={{fontSize: 19, color: '#77878F', padding: 5,}}>
            ₹156000</span><span style={{fontSize: 20, padding: 5, backgroundColor: '#EFD33D'}}>21% OFF</span></h3>
          <br />
          <div className='div-1-2-div1'>
            <p><span style={{color: '#5F6C72'}}>or</span><br /><br />Get it for 
              <span style={{color: '#2EB100'}}>Rs 90,0000</span></p>
            <h4> - <span style={{color: 'white'}}>……</span>01 <span style={{color: 'white'}}>……</span>+</h4>
          </div>
          <br />
          <img src={get17} alt="" />
          <br /><br />
          <div className='div-1-2-div1'>
            <button className='div-1-2-btn1'>🪨 Get DEAL ( ₹90k )</button>
            <button className='div-1-2-btn2'>🛒 ADD</button>
            <button className='div-1-2-btn3'>🗑️ BUY</button>
          </div>
          <br />    
          <div className='div-1-2-div1'>
            <p>🤍 Add to Wishlist <span style={{color: 'white'}}>…</span>↻ Add to Compare</p>
            <p>Share product: ▤ 🛍️ 🪽 ℗</p>
          </div>
          <br />
          <div className='div-1-2-div2'>
            <p>100% Guarantee Safe Checkout</p>
            <br /><img src={get20} alt="" />
          </div>
        </div>
      </div>
      <div className='div_2'>
        <div className='div_2-1'>
          <h2>DESCRIPTION</h2>
          <h3>ADDITIONAL INFORMATION</h3>
          <h3>SPECIFICATION</h3>
          <h3>REVIEW</h3>
        </div>
        <div className='div_2-2'>
          <p className='div_2-2-p1'><span style={{color: 'black'}}>Description</span><br /><br />The most powerful MacBook Pro 
            ever is here. With the blazing-fast M1 Pro or M1 Max chip — the first Apple silicon designed for pros — you get 
            groundbreaking performance and amazing battery life. Add to that a stunning Liquid Retina XDR display, the best 
            camera and audio ever in a Mac notebook, and all the ports you need. The first notebook of its kind, this MacBook 
            Pro is a beast. M1 Pro takes the exceptional performance of the M1 architecture to a whole new level for pro users.
            <br /><br />Even the most ambitious projects are easily handled with up to 10 CPU cores, up to 16 GPU cores, a 
            16‑core Neural Engine, and dedicated encode and decode media engines that support H.264, HEVC, and ProRes codecs.</p>
          <p className='div_2-2-p2'>Feature<br /><br />🈯 Free 1 Year Warranty<br /><br />💹 Free Shipping & Fasted Delivery<br /><br />
            ❇️ 100% Money-back guarantee<br /><br />✳️ 24/7 Customer support <br /><br />❎ Secure payment method</p>
          <p className='div_2-2-p3'>Shipping Information <br /><br /><br />Courier: <span style={{color: '#5F6C72'}}> 2 - 4 days, 
            free shipping</span><br /><br />Local Shipping:<span style={{color: '#5F6C72'}}> up to one week, ₹19.00</span><br />
            <br />UPS Ground Shipping:<span style={{color: '#5F6C72'}}> 4 - 6 days, ₹29.00</span><br /><br />Unishop Global Export:
            <span style={{color: '#5F6C72'}}> 3 - 4 days, ₹39.00</span></p>
        </div>
      </div>
      <div className='div3'>
        <div className='div3-div1'>
          <h2>FREQUENTLY BOUGHT TOGETHER</h2>
          <div>
            <p className='div3-div1-p'>VIEW ALL</p>
          </div>
        </div>
        <div className='div3-div2'>
          <img src={get21} alt="" />
        </div>
        <div className='div3-div2'>
          <img src={get21} alt="" />
        </div>
        <div className='div3-div2'>
          <img src={get21} alt="" />
        </div>
      </div>
      <div className='div8' id='s8'>
        <img src={get16} alt="" />
      </div>
    </div>
  );
};

export default Varoq4;