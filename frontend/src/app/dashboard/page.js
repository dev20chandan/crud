'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, addUser, updateUser, deleteUser, clearUserError } from '@/redux/slices/userSlice';
import UserTable from '@/components/UserTable';
import UserModal from '@/components/UserModal';
import Navbar from '@/components/Navbar';
import { Plus, Search, RefreshCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { list: users, loading, error } = useSelector((state) => state.users);
  const { token } = useSelector((state) => state.auth);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !token) {
      router.push('/login');
    } else if (mounted && token) {
      dispatch(fetchUsers());
    }
  }, [token, router, dispatch, mounted]);

  const handleAdd = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this user?')) {
      dispatch(deleteUser(id));
    }
  };

  const handleSubmit = async (formData) => {
    if (selectedUser) {
      await dispatch(updateUser({ id: selectedUser._id, userData: formData }));
    } else {
      await dispatch(addUser(formData));
    }
    setIsModalOpen(false);
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white">User Management</h1>
            <p className="mt-2 text-zinc-400">View, add, and manage your users in one place.</p>
          </div>
          
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white transition-all hover:bg-indigo-500 active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            <Plus className="h-5 w-5" />
            Add New User
          </button>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white outline-none transition-all focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => dispatch(fetchUsers())}
            className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400 transition-all hover:bg-white/10 hover:text-white active:scale-90"
            title="Refresh Data"
          >
            <RefreshCcw className={`h-5 w-5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
          </button>
        </div>

        {error && (
          <div className="mb-8 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-red-400 flex justify-between items-center">
            <p>{error}</p>
            <button onClick={() => dispatch(clearUserError())} className="text-xs uppercase font-bold hover:underline">Dismiss</button>
          </div>
        )}

        <UserTable 
          users={filteredUsers} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      </main>

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        user={selectedUser}
        loading={loading}
      />

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 h-[600px] w-[600px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>
    </div>
  );
}
