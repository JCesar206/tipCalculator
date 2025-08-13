import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(15);
  const [history, setHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const billAmount = parseFloat(bill);
  const tip = billAmount ? (billAmount * tipPercent) / 100 : 0;
  const total = billAmount ? billAmount + tip : 0;

  useEffect(() => {
    const stored = localStorage.getItem("tipHistory");
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tipHistory', JSON.stringify(history));
  }, [history]);

  const handleClearInputs = () => {
    setBill('');
    setTipPercent(15);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!billAmount) return;

    const entry = {
      id: editingId ?? Date.now(),
      bill: billAmount,
      tipPercent,
      tip: tip.toFixed(2),
      total: total.toFixed(2),
    };

    if (editingId) {
    
      setHistory((prev) =>
        prev.map((item) => (item.id === editingId ? entry : item))
      );
    } else {
    
      setHistory([entry, ...history]);
    }

    handleClearInputs();
  };

  const handleEdit = (item) => {
    setBill(item.bill.toString());
    setTipPercent(item.tipPercent);
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    if (confirm("¿Seguro que quieres eliminar todo el historial?")) {
      setHistory([]);
    }
  };

  return (
      <div className='min-h-screen pb-28 px-4 flex flex-col justify-center items-center bg-gray-100 text-gray-800'>
        <h1 className='text-3xl font-bold mb-6'>Calculadora de Propinas</h1>  
          <div className='w-full max-w-md bg-white shadow-md rounded-xl p-6 space-y-4'>
            <div>
              <label className='block font-semibold'>Cuenta Total ($)</label>
                <input 
                  type='number'
                  className='w-full border rounded-md p-2 mt-1'
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  placeholder='Ej: 250.00'
                />
            </div>

            <div>
              <label className='block font-semibold'>Porcentaje de Propina (%)</label>
                <input
                type='number'
                className='w-full border rounded-md p-2 mt-1'
                value={tipPercent}
                onChange={(e) => setTipPercent(Number(e.target.value))}
                min={0}
              />
            </div>

            <div className='text-lg'>
              <p>Propina: ${tip.toFixed(2)}</p>
              <p>Total: ${total.toFixed(2)}</p>
            </div>

            <div className='flex justify-between gap-4'>
              <button
                onClick={handleSave}
                className='w-full bg-green-400 hover:bg-green-700 text-white rounded-md font-semibold'
              >
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button
              onClick={handleClearInputs}
              className='w-full bg-red-400 hover:bg-red-700 text-white rounded-md font-semibold'
              >
                Limpiar
              </button>
            </div>
          </div>

          <div className='w-full max-w-md mt-6 mb-4'>
            <div className='flex justify-between items-center mb-2'>
              <h2 className='text-xl font-semibold mb-2'>Historial</h2>
                {history.length > 0 && (
                  <button 
                    onClick={handleClearHistory}
                    className='text-sm text-red-500 hover:underline'
                  >
                    Borrar Todo
                  </button>
                )}
            </div>

            {history.length === 0 ? (
            <p className='text-gray-600'>Aún no hay cálculos guardados.</p>
          ) : (
            <ul className='space-y-2'>
              {history.map((item) => (
                <li
                key={item.id}
                className='bg-white p-3 rounded-lg shadow flex justify-between text-sm'
                >
                  <div>
                    <p>
                      💰 ${item.bill} | {item.tipPercent}% → Propina: ${item.tip} | Total: ${item.total}
                    </p>
                  </div>
                <div className='flex gap-2'>
                  <button
                  onClick={() => handleEdit(item)}
                  className='text-blue-400 hover:underline'
                  >
                    Editar
                  </button>
                  <button
                  onClick={() => handleDelete(item.id)}
                  className='text-red-400 hover:underline'
                  >
                    Eliminar
                  </button>
                </div>
              </li>
              ))}
            </ul>
          )}
          </div>
          <Footer />
      </div>
  );
}