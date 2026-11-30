import React from 'react';
export default function Producto({ producto, onAgregar }) {
  return <div className="col">
    <article className="card h-100 product-card">
      <img src={producto.imagen} className="card-img-top product-img" alt={producto.nombre} loading="lazy"/>
      <div className="card-body d-flex flex-column">
        <span className="category-label">{producto.categoria}</span>
        <h3 className="h6 mt-2">{producto.nombre}</h3>
        <p className="text-secondary small mb-3">{producto.precio == null ? 'Precio según pack o cotización' : `$${producto.precio.toLocaleString('es-CL')}`}</p>
        <button className="btn btn-kids mt-auto" onClick={() => onAgregar(producto)}>Agregar al carrito</button>
      </div>
    </article>
  </div>;
}
