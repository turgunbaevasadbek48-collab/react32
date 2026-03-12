import Varoq1 from "./components/varoq1/Varoq1";
import Varoq2 from "./components/varoq2/Varoq2";
import Varoq3 from "./components/varoq3/Varoq3";
import Varoq4 from "./components/varoq4/Varoq4";
import Varoq5 from "./components/varoq5/Varoq5";

const data = [
  {
    p1: 'Welcome Suprava Saha !',
    p2: 'Deliver to 423651……|……Track your order……|……All Offers',
    h2: 'UNITED DEALS',
    btn: 'All Categories__________v',
  },
];

const App = () => {
  return (
    <div style={{display: 'flex', gap: 500}}>
      <Varoq1 header_list={[...data]}/>
      <Varoq2 header_list={[...data]}/>
      <Varoq3 header_list={[...data]}/>
      <Varoq4 header_list={[...data]}/>
      <Varoq5 header_list={[...data]}/>
    </div>
  );
};

export default App;