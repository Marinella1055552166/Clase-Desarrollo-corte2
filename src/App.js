import Tablero from './Tablero';

function App() {
  return (
    <div className='min-h-screen bg-orange-50 flex flex-col items-center py-10'>
      <h1 className='text-3xl font-bold text-orange-600 mb-2'>Crea tu pizza perfecta</h1>
      <p className='text-gray-500 mb-8'>Arrastra ingredientes a la pizza</p>
      <Tablero />
    </div>
  );
}

export default App;
