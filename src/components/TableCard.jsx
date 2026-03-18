import './TableCard.css'; 

const TableCard = ({ table }) => {
  return (
    <div className="table-card">
      <img
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80"
        alt={`Table ${table.name}`}
        className="table-image"
      />
      <div className="table-info">
        <h3>{table.name}</h3>
        <p>Seats: {table.capacity}</p>
        <p>Status: <span className={table.isAvailable ? 'available' : 'occupied'}>
          {table.isAvailable ? 'Available' : 'Occupied'}
        </span></p>
      </div>
    </div>
  );
};

export default TableCard;