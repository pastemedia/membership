import { useEffect, useState } from 'react';
import { getAllMembers, renewMembership, addMember, updateMemberStatuses } from '../services/db';
import { Member } from '../types';

export const MemberList = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    membership_type: 'Standard',
    expiry_date: ''
  });

  const fetchMembers = async () => {
    await updateMemberStatuses();
    setLoading(true);
    const m = await getAllMembers();
    setMembers(m);
    setLoading(false);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleRenew = async (id: number) => {
    try {
      await renewMembership(id);
      await fetchMembers();
      alert('Membership renewed successfully!');
    } catch (e) {
      console.error(e);
      alert('Failed to renew membership.');
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMember(newMember);
      setShowAddForm(false);
      setNewMember({
        name: '',
        email: '',
        phone: '',
        address: '',
        membership_type: 'Standard',
        expiry_date: ''
      });
      await fetchMembers();
    } catch (e) {
      console.error(e);
      alert('Failed to add member.');
    }
  };

  if (loading) return <div>Loading members...</div>;

  return (
    <div className="member-list-container">
      <div className="header-with-action">
        <h2>Members</h2>
        <button onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : 'Add Member'}
        </button>
      </div>

      {showAddForm && (
        <form className="add-member-form" onSubmit={handleAddMember}>
          <div className="form-group">
            <label>Name:</label>
            <input
              required
              value={newMember.name}
              onChange={e => setNewMember({...newMember, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={newMember.email}
              onChange={e => setNewMember({...newMember, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Expiry Date:</label>
            <input
              type="date"
              required
              value={newMember.expiry_date}
              onChange={e => setNewMember({...newMember, expiry_date: e.target.value})}
            />
          </div>
          <button type="submit">Save Member</button>
        </form>
      )}

      <table className="member-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Expiry Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td><span className={`status-badge ${m.status}`}>{m.status}</span></td>
              <td>{m.expiry_date ? new Date(m.expiry_date).toLocaleDateString() : 'N/A'}</td>
              <td>
                <button onClick={() => handleRenew(m.id)}>Renew</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
