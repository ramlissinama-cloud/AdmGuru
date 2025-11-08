
import React, { useState } from 'react';
import type { AppDatabase } from '../../types';
import { createNewDatabaseFile, openDatabaseFile } from '../../services/fileService';
import Button from '../common/Button';
import Card from '../common/Card';
import { APP_NAME } from '../../constants';
import { FolderOpen, FilePlus } from 'lucide-react';

interface WelcomeViewProps {
  onDatabaseLoaded: (fileHandle: FileSystemFileHandle, db: AppDatabase) => void;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onDatabaseLoaded }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNewDbForm, setShowNewDbForm] = useState(false);
  const [year, setYear] = useState(new Date().getFullYear() + '/' + (new Date().getFullYear() + 1));
  const [className, setClassName] = useState('');

  const handleOpen = async () => {
    setIsLoading(true);
    setError(null);
    const result = await openDatabaseFile();
    if (result) {
      onDatabaseLoaded(result.fileHandle, result.db);
    } else {
      setError('Gagal membuka file. Pastikan file yang dipilih benar.');
    }
    setIsLoading(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!year || !className) {
        setError("Tahun Ajaran dan Nama Kelas harus diisi.");
        return;
    }

    setIsLoading(true);
    setError(null);
    const newDb: AppDatabase = {
      dbInfo: { academicYear: year, className: className },
      settings: {
        schoolName: '', npsn: '', schoolAddress: '',
        headmasterName: '', headmasterNip: '',
        teacherName: '', teacherNip: '',
        reportCardCity: '', reportCardDate: '',
        academicYear: year, semester: 'Ganjil',
      },
      students: [], attendance: [], savings: [], subjects: [], grades: [], kaih: [], behavior: [], journal: [],
    };
    const result = await createNewDatabaseFile(newDb);
    if (result) {
      onDatabaseLoaded(result.fileHandle, result.db);
    } else {
      setError('Gagal membuat file baru. Mungkin Anda membatalkan dialog penyimpanan.');
    }
    setIsLoading(false);
    setShowNewDbForm(false);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 p-4">
      <Card className="max-w-md w-full">
        <div className="text-center p-6">
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">{APP_NAME}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Administrasi wali kelas 100% offline.</p>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}

        {!showNewDbForm ? (
            <div className="p-6 space-y-4">
            <Button onClick={handleOpen} className="w-full text-lg" disabled={isLoading}>
                <FolderOpen/> {isLoading ? 'Membuka...' : 'Buka Database Kelas'}
            </Button>
            <Button onClick={() => setShowNewDbForm(true)} variant="secondary" className="w-full text-lg" disabled={isLoading}>
                <FilePlus /> Buat Database Baru
            </Button>
            </div>
        ) : (
            <form onSubmit={handleCreate} className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-center">Buat Database Kelas Baru</h3>
                <div>
                    <label htmlFor="year" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tahun Ajaran</label>
                    <input type="text" id="year" value={year} onChange={e => setYear(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required />
                </div>
                 <div>
                    <label htmlFor="className" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nama Kelas</label>
                    <input type="text" id="className" value={className} onChange={e => setClassName(e.target.value)} placeholder="Contoh: 4B" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required />
                </div>
                <div className="flex gap-2">
                    <Button type="button" variant="secondary" onClick={() => setShowNewDbForm(false)} className="w-full" disabled={isLoading}>Batal</Button>
                    <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? 'Membuat...' : 'Buat & Simpan'}</Button>
                </div>
            </form>
        )}
      </Card>
    </div>
  );
};

export default WelcomeView;