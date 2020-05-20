import React, { useState, useEffect } from 'react';
import useData from '../hooks/useData';

function Home() {
  const { data, loading, error } = useData('/api/items');

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;

  return (
    <div className="home">
      <h1>Welcome to react-ecommerce-ui</h1>
      <p>E-commerce frontend built with React and Redux</p>
      <div className="grid">
        {data && data.map(item => (
          <div key={item.id} className="card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;