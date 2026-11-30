import React, { Component } from 'react';
// Componente de clase para demostrar state y this.setState(), según el examen.
export default class Carrito extends Component {
  constructor(props) { super(props); this.state = { productos: [] }; }
  agregarProducto = (producto) => {
    this.setState((prev) => ({ productos: [...prev.productos, producto] }));
  };
  quitarProducto = (indice) => {
    this.setState((prev) => ({ productos: prev.productos.filter((_, i) => i !== indice) }));
  };
  render() {
    const { productos } = this.state;
    return <section className="cart-panel" id="carrito">
      <div className="d-flex justify-content-between align-items-center"><h2 className="h5 mb-0">Mi selección</h2><span className="badge text-bg-light">{productos.length} artículos</span></div>
      {productos.length === 0 ? <p className="text-secondary small mt-3 mb-0">Aún no agregas juegos. Explora nuestro catálogo.</p> : <ul className="list-group list-group-flush mt-3">{productos.map((p,i)=><li key={`${p.id}-${i}`} className="list-group-item d-flex justify-content-between align-items-center px-0"><span>{p.nombre}</span><button className="btn btn-sm btn-outline-danger" onClick={()=>this.quitarProducto(i)}>Quitar</button></li>)}</ul>}
      <button className="btn btn-kids w-100 mt-3" disabled={!productos.length} onClick={()=>this.props.onContinuar(productos)}>Solicitar reserva</button>
      <p className="small text-secondary mt-2 mb-0">La solicitud queda sujeta a confirmación de disponibilidad. No se realizan pagos en línea.</p>
    </section>;
  }
}
