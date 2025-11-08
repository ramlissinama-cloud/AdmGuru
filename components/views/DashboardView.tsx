
import React from 'react';
import type { AppDatabase } from '../../types';
import Card from '../common/Card';
import { Users, UserCheck, UserX } from 'lucide-react';

interface DashboardViewProps {
  db: AppDatabase;
}

const DashboardView: React.FC<DashboardViewProps> = ({ db }) => {
  const today = new Date().toISOString().split('T')[0];
  const attendanceToday = db.attendance.filter(att => att.date === today);
  const studentsPresent = db.students.length - attendanceToday.length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Beranda</h1>
      <p className="text-slate-600 dark:text-slate-400">
        Selamat datang di {db.dbInfo.className}, Tahun Ajaran {db.dbInfo.academicYear}.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
              <Users size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Siswa</p>
              <p className="text-2xl font-bold">{db.students.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300">
              <UserCheck size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Hadir Hari Ini</p>
              <p className="text-2xl font-bold">{studentsPresent}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300">
              <UserX size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Tidak Hadir Hari Ini</p>
              <p className="text-2xl font-bold">{attendanceToday.length}</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Future shortcuts can be added here */}
      <Card title="Jalan Pintas">
          <p className="text-slate-500 dark:text-slate-400">Fitur jalan pintas akan ditambahkan di versi mendatang.</p>
      </Card>
    </div>
  );
};

export default DashboardView;