import { useState } from 'react';
import { createTable, updateTable } from '../services/api';
import './TableForm.css';

const TableForm = ({ table, onClose, onSave }) => {
    const [name, setName] = useState(table.name || '');
    const [capacity, setCapacity] = useState(table.capacity || 1);
    const [isAvailable, setIsAvailable] = useState(
        table.isAvailable !== undefined ? table.isAvailable : true
    );
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const tableData = { name, capacity, isAvailable };

        try {
            let response;
            if (table._id) {
                // Update existing table
                response = await updateTable(table._id, tableData);
            } else {
                // Create new table
                response = await createTable(tableData);
            }

            console.log('Table saved:', response.data);
            if (onSave) onSave(response.data); // pass saved table to parent
            onClose(); // close modal
        } catch (err) {
            console.error('Error saving table:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="table-form-overlay">
            <div className="table-form-container">
                <h2>{table._id ? 'Edit Table' : 'Create Table'}</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Name:
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Seats:
                        <input
                            type="number"
                            value={capacity}
                            onChange={(e) => setCapacity(Number(e.target.value))}
                            min={1}
                            required
                        />
                    </label>

                    <label>
                        Available:
                        <input
                            type="checkbox"
                            checked={isAvailable}
                            onChange={(e) => setIsAvailable(e.target.checked)}
                        />
                    </label>

                    <div className="table-form-buttons">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TableForm;