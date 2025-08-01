// import React, { useState } from 'react';
// import './ClientTable.css';


// const ClientTable = () => {
//   const [clients] = useState([
//     { id: 1, name: 'TechCorp Inc.', service: 'Cloud Hosting', status: 'Active', projects: 5, lastContact: '2023-06-15' },
//     { id: 2, name: 'Innovate Labs', service: 'Web Development', status: 'Active', projects: 3, lastContact: '2023-06-14' },
//     { id: 3, name: 'Global Solutions', service: 'Network Security', status: 'Pending', projects: 1, lastContact: '2023-06-10' },
//     { id: 4, name: 'Digital Dynamics', service: 'Mobile App Development', status: 'Active', projects: 7, lastContact: '2023-06-08' },
//     { id: 5, name: 'Future Systems', service: 'IT Consulting', status: 'Inactive', projects: 2, lastContact: '2023-05-20' },
//     { id: 6, name: 'Smart Enterprises', service: 'Data Analytics', status: 'Active', projects: 4, lastContact: '2023-06-12' },
//   ]);

//   const getStatusClass = (status) => {
//     return status.toLowerCase().replace(' ', '-');
//   };

//   return (
//     <div className="client-table">
//       <div className="table-header">
//         <h2>Clients Overview</h2>
//         <button className="add-client">+ Add Client</button>
//       </div>
//       <div className="table-container">
//         <table>
//           <thead>
//             <tr>
//               <th>Client Name</th>
//               <th>Service</th>
//               <th>Status</th>
//               <th>Projects</th>
//               <th>Last Contact</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {clients.map(client => (
//               <tr key={client.id}>
//                 <td>{client.name}</td>
//                 <td>{client.service}</td>
//                 <td>
//                   <span className={`status-badge ${getStatusClass(client.status)}`}>
//                     {client.status}
//                   </span>
//                 </td>
//                 <td>{client.projects}</td>
//                 <td>{client.lastContact}</td>
//                 <td>
//                   <button className="action-btn view">View</button>
//                   <button className="action-btn edit">Edit</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ClientTable;


// import React, { useState } from 'react';
// import './ClientTable.css';

// const ClientTable = () => {
//   const [clients, setClients] = useState([
//     { id: 1, name: 'TechCorp Inc.', service: 'Cloud Hosting', status: 'Active', projects: 5, lastContact: '2023-06-15' },
//     { id: 2, name: 'Innovate Labs', service: 'Web Development', status: 'Active', projects: 3, lastContact: '2023-06-14' },
//     { id: 3, name: 'Global Solutions', service: 'Network Security', status: 'Pending', projects: 1, lastContact: '2023-06-10' },
//     { id: 4, name: 'Digital Dynamics', service: 'Mobile App Development', status: 'Active', projects: 7, lastContact: '2023-06-08' },
//     { id: 5, name: 'Future Systems', service: 'IT Consulting', status: 'Inactive', projects: 2, lastContact: '2023-05-20' },
//     { id: 6, name: 'Smart Enterprises', service: 'Data Analytics', status: 'Active', projects: 4, lastContact: '2023-06-12' },
//   ]);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newClient, setNewClient] = useState({
//     name: '',
//     service: '',
//     status: 'Active',
//     projects: 1,
//     lastContact: new Date().toISOString().split('T')[0], // Today's date
//   });

//   const getStatusClass = (status) => {
//     return status.toLowerCase().replace(' ', '-');
//   };

//   const handleAddClient = () => {
//     if (!newClient.name || !newClient.service) {
//       alert('Client Name and Service are required!');
//       return;
//     }

//     const client = {
//       ...newClient,
//       id: clients.length + 1, // Simple ID assignment
//       projects: Number(newClient.projects),
//     };

//     setClients([client, ...clients]); // Add to top of list
//     setNewClient({ name: '', service: '', status: 'Active', projects: 1, lastContact: new Date().toISOString().split('T')[0] });
//     setIsModalOpen(false);
//   };

//   return (
//     <div className="client-table">
//       {/* Header with Add Button */}
//       <div className="table-header">
//         <h2>Clients Overview</h2>
//         <button className="add-client" onClick={() => setIsModalOpen(true)}>
//           + Add Client
//         </button>
//       </div>

//       {/* Table */}
//       <div className="table-container">
//         <table>
//           <thead>
//             <tr>
//               <th>Client Name</th>
//               <th>Service</th>
//               <th>Status</th>
//               <th>Projects</th>
//               <th>Last Contact</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {clients.map((client) => (
//               <tr key={client.id}>
//                 <td>{client.name}</td>
//                 <td>{client.service}</td>
//                 <td>
//                   <span className={`status-badge ${getStatusClass(client.status)}`}>
//                     {client.status}
//                   </span>
//                 </td>
//                 <td>{client.projects}</td>
//                 <td>{client.lastContact}</td>
//                 <td>
//                   <button className="action-btn view">View</button>
//                   <button className="action-btn edit">Edit</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal for Adding New Client */}
//       {isModalOpen && (
//         <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <h3>Add New Client</h3>
//             <form onSubmit={(e) => { e.preventDefault(); handleAddClient(); }}>
//               <div className="form-group">
//                 <label>Client Name *</label>
//                 <input
//                   type="text"
//                   value={newClient.name}
//                   onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Service *</label>
//                 <input
//                   type="text"
//                   value={newClient.service}
//                   onChange={(e) => setNewClient({ ...newClient, service: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Status</label>
//                 <select
//                   value={newClient.status}
//                   onChange={(e) => setNewClient({ ...newClient, status: e.target.value })}
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>
//               <div className="form-group">
//                 <label>Projects</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={newClient.projects}
//                   onChange={(e) => setNewClient({ ...newClient, projects: e.target.value })}
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Last Contact</label>
//                 <input
//                   type="date"
//                   value={newClient.lastContact}
//                   onChange={(e) => setNewClient({ ...newClient, lastContact: e.target.value })}
//                 />
//               </div>

//               <div className="modal-actions">
//                 <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>
//                   Cancel
//                 </button>
//                 <button type="submit" className="save-btn">
//                   Add Client
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ClientTable;


import React, { useState } from 'react';
import './ClientTable.css';

const ClientTable = () => {
  const [clients, setClients] = useState([
    { id: 1, name: 'TechCorp Inc.', service: 'Cloud Hosting', status: 'Active', projects: 5, lastContact: '2023-06-15' },
    { id: 2, name: 'Innovate Labs', service: 'Web Development', status: 'Active', projects: 3, lastContact: '2023-06-14' },
    { id: 3, name: 'Global Solutions', service: 'Network Security', status: 'Pending', projects: 1, lastContact: '2023-06-10' },
    { id: 4, name: 'Digital Dynamics', service: 'Mobile App Development', status: 'Active', projects: 7, lastContact: '2023-06-08' },
    { id: 5, name: 'Future Systems', service: 'IT Consulting', status: 'Inactive', projects: 2, lastContact: '2023-05-20' },
    { id: 6, name: 'Smart Enterprises', service: 'Data Analytics', status: 'Active', projects: 4, lastContact: '2023-06-12' },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  const [newClient, setNewClient] = useState({
    name: '',
    service: '',
    status: 'Active',
    projects: 1,
    lastContact: new Date().toISOString().split('T')[0],
  });

  // Add new client
  const handleAddClient = () => {
    if (!newClient.name || !newClient.service) {
      alert('Client Name and Service are required!');
      return;
    }

    const client = {
      ...newClient,
      id: Math.max(...clients.map(c => c.id), 0) + 1,
      projects: Number(newClient.projects),
    };

    setClients([client, ...clients]);
    setNewClient({ name: '', service: '', status: 'Active', projects: 1, lastContact: new Date().toISOString().split('T')[0] });
    setIsAddModalOpen(false);
  };

  // Open edit modal
  const openEditModal = (client) => {
    setEditingClient({ ...client });
    setIsEditModalOpen(true);
  };

  // Save edited client
  const handleSaveEdit = () => {
    if (!editingClient.name || !editingClient.service) {
      alert('Client Name and Service are required!');
      return;
    }

    setClients(
      clients.map(c => (c.id === editingClient.id ? { ...editingClient, projects: Number(editingClient.projects) } : c))
    );
    setEditingClient(null);
    setIsEditModalOpen(false);
  };

  // Delete client
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replace(' ', '-');
  };

  return (
    <div className="client-table">
      {/* Header */}
      <div className="table-header">
        <h2>Clients Overview</h2>
        <button className="add-client" onClick={() => setIsAddModalOpen(true)}>
          + Add Client
        </button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Service</th>
              <th>Status</th>
              <th>Projects</th>
              <th>Last Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>{client.name}</td>
                <td>{client.service}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(client.status)}`}>
                    {client.status}
                  </span>
                </td>
                <td>{client.projects}</td>
                <td>{client.lastContact}</td>
                <td>
                  <button
                    className="action-btn edit"
                    onClick={() => openEditModal(client)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => handleDelete(client.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Client</h3>
            <form onSubmit={(e) => { e.preventDefault(); handleAddClient(); }}>
              <div className="form-group">
                <label>Client Name *</label>
                <input
                  type="text"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Service *</label>
                <input
                  type="text"
                  value={newClient.service}
                  onChange={(e) => setNewClient({ ...newClient, service: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={newClient.status}
                  onChange={(e) => setNewClient({ ...newClient, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="form-group">
                <label>Projects</label>
                <input
                  type="number"
                  min="0"
                  value={newClient.projects}
                  onChange={(e) => setNewClient({ ...newClient, projects: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Last Contact</label>
                <input
                  type="date"
                  value={newClient.lastContact}
                  onChange={(e) => setNewClient({ ...newClient, lastContact: e.target.value })}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Add Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && editingClient && (
        <div className="modal-overlay" onClick={() => setIsEditModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Client</h3>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveEdit(); }}>
              <div className="form-group">
                <label>Client Name *</label>
                <input
                  type="text"
                  value={editingClient.name}
                  onChange={(e) => setEditingClient({ ...editingClient, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Service *</label>
                <input
                  type="text"
                  value={editingClient.service}
                  onChange={(e) => setEditingClient({ ...editingClient, service: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={editingClient.status}
                  onChange={(e) => setEditingClient({ ...editingClient, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="form-group">
                <label>Projects</label>
                <input
                  type="number"
                  min="0"
                  value={editingClient.projects}
                  onChange={(e) => setEditingClient({ ...editingClient, projects: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Last Contact</label>
                <input
                  type="date"
                  value={editingClient.lastContact}
                  onChange={(e) => setEditingClient({ ...editingClient, lastContact: e.target.value })}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsEditModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientTable;