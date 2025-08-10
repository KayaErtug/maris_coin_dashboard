import React, { useState } from 'react';

const ProfileHeader = ({ user, onUserUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);

  const handleSave = () => {
    onUserUpdate({ name });
    setEditing(false);
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-sm flex items-center space-x-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold">
        {user.name.charAt(0)}
      </div>
      <div className="flex-1">
        {editing ? (
          <>
            <input
              type="text"
              className="w-full rounded-md border border-border p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="mt-2 space-x-2">
              <button
                className="btn btn-primary"
                onClick={handleSave}
              >
                Save
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setName(user.name);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold">{user.name}</h2>
            <button
              className="text-sm text-primary underline mt-1"
              onClick={() => setEditing(true)}
            >
              Edit Name
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
