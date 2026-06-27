import Dither from './components/Dither';

export default function App() {
  return (
    <div className="page">
      <Dither
        waveColor={[0.659, 0.333, 0.969]}
        disableAnimation={false}
        enableMouseInteraction={true}
        colorNum={4}
        waveAmplitude={0.3}
        waveFrequency={3}
        waveSpeed={0.05}
      />
      <div className="page-content">
        <h1>Loyverse Dashboard</h1>
      </div>
    </div>
  );
}
