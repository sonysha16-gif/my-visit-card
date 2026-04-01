import './index.css';
import StarField from './components/StarField';
import Card from './components/Card';

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <StarField />
      <div className="fixed top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] -z-[5]" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] -z-[5]" />
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <Card />
      </div>
    </div>
  );
}

export default App;