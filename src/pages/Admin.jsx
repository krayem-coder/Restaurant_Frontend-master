import { useEffect, useState } from 'react';
import { getAllTables, deleteTable } from '../services/api';
import TableForm from '../components/TableForm';
import Navbar from '../components/Navbar';
import './Admin.css';

const Admin = () => {
  const [tables, setTables] = useState([]);
  const [editingTable, setEditingTable] = useState(null);

  useEffect(() => {
    getAllTables().then(res => setTables(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this table?')) return;

    try {
      console.log('Deleting table with ID:', id);
      await deleteTable(id);
      setTables(prev => prev.filter(t => t._id !== id));
      console.log('Table deleted:', id);
    } catch (err) {
      console.error('Error deleting table:', err);
      alert('Failed to delete table.');
    }
  };

  return (
    <>
      <Navbar />
      <div className="admin-container">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <button onClick={() => setEditingTable({})}>Create Table</button>
        </div>

        {editingTable && (
          <TableForm
            table={editingTable}
            onClose={() => setEditingTable(null)}
            onSave={(savedTable) => {
              setTables(prev => {
                const exists = prev.find(t => t._id === savedTable._id);
                if (exists) {
                  return prev.map(t => (t._id === savedTable._id ? savedTable : t));
                } else {
                  return [...prev, savedTable];
                }
              });
            }}
          />
        )}

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tables.map(table => (
              <tr key={table._id}>
                <td>{table.name}</td>
                <td>{table.capacity}</td>
                <td>{table.isAvailable ? 'Available' : 'Occupied'}</td>
                <td>
                  <button className="edit-btn" onClick={() => setEditingTable(table)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(table._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Admin;