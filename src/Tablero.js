import { useState } from "react";

const INGREDIENTES = [
  { id: "pepperoni", nombre: "Pepperoni",    icono: "🍖", precio: 2000, color: "bg-red-100 text-red-800 border-red-200" },
  { id: "pollo",     nombre: "Pollo",         icono: "🍗", precio: 2500, color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  { id: "jamon",     nombre: "Jamon",          icono: "🥩", precio: 2000, color: "bg-pink-100 text-pink-800 border-pink-200" },
  { id: "champi",    nombre: "Champinones",   icono: "🍄", precio: 1500, color: "bg-amber-100 text-amber-800 border-amber-200" },
  { id: "piment",    nombre: "Pimenton",      icono: "🫑", precio: 1000, color: "bg-green-100 text-green-800 border-green-200" },
  { id: "queso",     nombre: "Extra queso",   icono: "🧀", precio: 2000, color: "bg-orange-100 text-orange-800 border-orange-200" },
  { id: "anana",     nombre: "Pina",           icono: "🍍", precio: 1200, color: "bg-lime-100 text-lime-800 border-lime-200" },
  { id: "aji",       nombre: "Jalapeno",      icono: "🌶", precio: 1000, color: "bg-rose-100 text-rose-800 border-rose-200" },
];

const BASE = 8000;

function Modal({ ingredientes, total, onCerrar }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-xl">
        <div className="text-6xl mb-4">🍕</div>
        <h2 className="text-2xl font-bold text-orange-600 mb-1">Pedido confirmado</h2>
        <p className="text-gray-500 text-sm mb-4">Tu pizza esta en camino</p>

        <div className="bg-orange-50 rounded-xl p-4 mb-4 text-left">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Tu pedido</p>
          <div className="flex flex-wrap gap-2">
            {ingredientes.map(item => (
              <span key={item.id} className={"px-3 py-1 rounded-full text-xs font-medium border " + item.color}>
                {item.icono} {item.nombre}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-600 font-medium">Total a pagar:</span>
          <span className="text-green-600 text-xl font-bold">${total.toLocaleString("es-CO")}</span>
        </div>

        <p className="text-gray-400 text-xs mb-4">Tiempo estimado: 30 minutos</p>

        <button onClick={onCerrar}
          className="w-full py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
          Cerrar
        </button>
      </div>
    </div>
  );
}

function Tablero() {
  const [enPizza, setEnPizza] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  const agregar = (id) => { if (!enPizza.includes(id)) setEnPizza([...enPizza, id]); };
  const quitar  = (id) => setEnPizza(enPizza.filter(i => i !== id));
  const limpiar = () => setEnPizza([]);

  const pedir = () => {
    if (enPizza.length === 0) return alert("Agrega al menos un ingrediente!");
    setMostrarModal(true);
  };

  const total = BASE + enPizza.reduce((sum, id) => {
    const item = INGREDIENTES.find(i => i.id === id);
    return sum + (item ? item.precio : 0);
  }, 0);

  const ingredientesEnPizza = enPizza.map(id => INGREDIENTES.find(i => i.id === id));

  return (
    <div className="flex gap-8 items-start flex-wrap justify-center px-4">

      {mostrarModal && (
        <Modal
          ingredientes={ingredientesEnPizza}
          total={total}
          onCerrar={() => { setMostrarModal(false); limpiar(); }}
        />
      )}

      <div className="flex flex-col items-center gap-4">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); agregar(e.dataTransfer.getData("text/plain")); }}
          className={"w-64 h-64 rounded-full flex items-center justify-center relative transition-all duration-200 border-4 border-dashed " + (dragOver ? "border-orange-400 bg-orange-100" : "border-yellow-400 bg-yellow-200")}
        >
          <div className="w-52 h-52 rounded-full bg-yellow-400 absolute">
            <div className="w-40 h-40 rounded-full bg-red-500 absolute top-6 left-6" />
          </div>
          <div className="absolute w-full h-full rounded-full overflow-hidden">
            {enPizza.map((id, idx) => {
              const item = INGREDIENTES.find(i => i.id === id);
              const angle = (idx / enPizza.length) * 2 * Math.PI;
              const cx = 128 + 55 * Math.cos(angle);
              const cy = 128 + 55 * Math.sin(angle);
              return <span key={id} className="absolute text-2xl" style={{ left: cx - 14, top: cy - 14 }}>{item.icono}</span>;
            })}
          </div>
          {enPizza.length === 0 && <span className="text-yellow-800 text-sm font-medium z-10 text-center px-6">Suelta ingredientes aqui</span>}
        </div>

        <div className="w-64 min-h-16 border border-dashed border-gray-300 rounded-xl bg-gray-50 p-3 flex flex-wrap gap-2">
          {enPizza.length === 0
            ? <span className="text-gray-400 text-xs">Ningun ingrediente aun</span>
            : enPizza.map(id => {
                const item = INGREDIENTES.find(i => i.id === id);
                return (
                  <button key={id} onClick={() => quitar(id)} className={"px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 " + item.color}>
                    {item.icono} {item.nombre} x
                  </button>
                );
              })}
        </div>

        <div className="flex gap-2 w-64">
          <button onClick={limpiar} className="flex-1 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 transition">Limpiar</button>
          <button onClick={pedir} className="flex-1 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition">Pedir pizza</button>
        </div>

        <p className="text-base font-medium text-gray-700">Total: <span className="text-green-600">${total.toLocaleString("es-CO")}</span></p>
      </div>

      <div className="flex flex-col gap-3 w-56">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ingredientes</p>
        {INGREDIENTES.map(item => (
          <div key={item.id} draggable={!enPizza.includes(item.id)} onDragStart={(e) => e.dataTransfer.setData("text/plain", item.id)}
            className={"flex items-center gap-3 px-3 py-2 rounded-xl border text-sm font-medium transition-all duration-150 select-none " + item.color + " " + (enPizza.includes(item.id) ? "opacity-40 cursor-not-allowed" : "cursor-grab active:scale-95 hover:scale-105")}>
            <span className="text-xl">{item.icono}</span>
            <span className="flex-1">{item.nombre}</span>
            <span className="text-xs opacity-60">+${item.precio.toLocaleString("es-CO")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tablero;