'use client';

import React from 'react';
import { Edit2, Trash2, User as UserIcon } from 'lucide-react';

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/30 backdrop-blur-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">User</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Email</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Created At</th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user._id} className="group transition-colors hover:bg-white/5">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20 transition-all group-hover:scale-110">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-white">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-zinc-400 font-mono text-sm">{user.email || 'N/A'}</td>
                <td className="px-6 py-4 text-zinc-500 text-sm">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-2 rounded-lg text-zinc-400 hover:bg-indigo-500/10 hover:text-indigo-400 transition-all active:scale-90"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(user._id)}
                      className="p-2 rounded-lg text-zinc-400 hover:bg-red-500/10 hover:text-red-400 transition-all active:scale-90"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 rounded-full bg-white/5 p-4">
            <UserIcon className="h-8 w-8 text-zinc-600" />
          </div>
          <p className="text-zinc-500">No users found</p>
        </div>
      )}
    </div>
  );
};

export default UserTable;
