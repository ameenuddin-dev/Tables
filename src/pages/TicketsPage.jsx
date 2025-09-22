import { useState } from 'react';
import DataTable from '../components/DataTable';
import TicketModal from '../components/TicketModal';

const TicketsPage = () => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold mb-4">Search</h1>

      <DataTable
        url="https://jsonplaceholder.typicode.com/users"
        onRowClick={(row) => setSelectedTicket(row)}
      />

      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </div>
  );
};

export default TicketsPage;
