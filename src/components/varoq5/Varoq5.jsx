import get1 from '../../assets/get1.png';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import get16 from '../../assets/get16.png';
import get23 from '../../assets/get23.png';
import './Varoq5.css';

const goBanner = (id) => {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
};

const Varoq5 = ({ header_list }) => {
  console.log(header_list);
  return (
    <div className="varoq5" id="s5">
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
      <div className='div1'>
        <div className='div1-1'>
          <h2>‹</h2>
          <h3>All Categories</h3>
          <p>▦▤ Showing 1 - 40 of 145 items</p>
        </div>
        <div className='div1-2'>
          <p>To Show:</p>
          <h3>9</h3>
          <h2>Position <span style={{color: '#EDEDED'}}>…………………</span>⋁</h2>
        </div>
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div2'>
        <img src={get23} alt="" />
      </div>
      <div className='div8'>
        <img src={get16} alt="" />
      </div>
    </div>
  );
};

export default Varoq5;