import { Counter, Logo, Wrapper } from './components';
import logo from './assets/logo.jpg';

const DEFAULT_VALUE = {
  FIRST: 0,
  SECOND: 5,
};

const App = () => {
  return (
    <Wrapper>
      <Logo
        src={logo}
        alt='Main logo'
      />
      <p>Counters:</p>

      <div className='counters-row'>
        <Counter defaultValue={DEFAULT_VALUE.FIRST} />
        <Counter defaultValue={DEFAULT_VALUE.SECOND} />
      </div>
    </Wrapper>
  );
};

export default App;
