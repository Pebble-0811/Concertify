import React from 'react'
import { useEffect, useState } from 'react';
export default function TheCards() {
    const [data , setData] =useState([]);
   useEffect(() => {
  async function FetchApiData() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'GET'
      });

      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  FetchApiData(); // call the function
}, []);

  return (
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
  {data.length > 0 ? (
    data.map(item => (
      <div key={item.id} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
        <p className="text-gray-300">{item.body}</p>
      </div>
    ))
  ) : (
    <p className="text-gray-400 text-center col-span-full">Loading...</p>
  )}
</div>

  )
}
