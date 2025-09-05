import s from './App.module.scss';
import { CardSlider } from '../components/CardSlider/CardSlider.tsx';

function App() {
  return (
    <div className={s.app}>
      <CardSlider />
    </div>
  );
}

export default App;
