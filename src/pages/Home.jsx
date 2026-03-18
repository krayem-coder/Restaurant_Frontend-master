import { useEffect, useState } from 'react';
import TableCard from '../components/TableCard';
import { getAllTables } from '../services/api';
import Navbar from '../components/Navbar';
import './Home.css';

const Home = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllTables()
      .then(res => {
        console.log('Tables API response:', res);
        setTables(res.data);
      })
      .catch(err => console.error('Error fetching tables:', err))
      .finally(() => setLoading(false)); 
  }, []);

  return (
    <div>
      <Navbar />
      <h1>Restaurant List</h1>

      {loading && <p>Loading tables...</p>}

      {!loading && tables.length === 0 && (
        <p>No tables found in the database.</p>
      )}

      {!loading && tables.length > 0 && (
        <div className="cards-container">
          {tables.map(table => (
            <TableCard key={table._id} table={table} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;