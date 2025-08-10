import React, { useState } from 'react';

const AccountInformation = ({ user, onUserUpdate }) => {
  const [email, setEmail] = useState(user.email);
  const [editing, setEditing] = useState(false);

  const handleSave = () => {
    onUserUpdate({ email });
    setEditing(false);
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-sm mt-6">
      <h3 className="text-lg font-semibold mb-4">Account Information</h3>

      {editing ? (
        <>
          <label className="block mb-2 text-sm font-medium">Email Address</label>
          <input
            type="email"
            className="w-full rounded-md border border-border p-2 mb-4"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="space-x-2">
            <button
              className="btn btn-primary"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setEmail(user.email);
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-muted-foreground mb-2">Email Address</p>
          <p className="mb-4">{user.email}</p>
          <button
            className="text-sm text-primary underline"
            onClick={() => setEditing(true)}
          >
            Edit Email
          </button>
        </>
      )}
    </div>
  );
};

export default AccountInformation;
