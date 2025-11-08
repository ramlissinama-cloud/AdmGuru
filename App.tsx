
import React, { useState, useEffect, useCallback } from 'react';
import type { AppDatabase, ViewType } from './types';
import { saveDatabaseFile } from './services/fileService';
import WelcomeView from './components/views/WelcomeView';
import Layout from './components/layout/Layout';
import DashboardView from './components/views/DashboardView';
// Placeholder for other views
const ComingSoonView = ({ title }: { title: string }) => (
    <div className="flex items-center justify-center h-full">
        <div className="text-center">
            <h1 className="text-4xl font-bold">{title}</h1>
            <p className="mt-4 text-slate-500 dark:text-slate-400">Fitur ini sedang dalam pengembangan.</p>
        </div>
    </div>
);

const App: React.FC = () => {
  const [db, setDb] = useState<AppDatabase | null>(null);
  const [fileHandle, setFileHandle] = useState<FileSystemFileHandle | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isDirty]);

  const handleDatabaseLoaded = (handle: FileSystemFileHandle, database: AppDatabase) => {
    setFileHandle(handle);
    setDb(database);
    setIsDirty(false);
    setCurrentView('dashboard');
  };

  const handleSave = useCallback(async () => {
    if (!fileHandle || !db || !isDirty) return;

    setIsSaving(true);
    const success = await saveDatabaseFile(fileHandle, db);
    if (success) {
      setIsDirty(false);
      // You can add a success toast notification here
    } else {
      // You can add an error toast notification here
      alert('Gagal menyimpan file. Coba lagi.');
    }
    setIsSaving(false);
  }, [fileHandle, db, isDirty]);

  const renderCurrentView = () => {
    if (!db) return null;

    switch (currentView) {
      case 'dashboard':
        return <DashboardView db={db} />;
      case 'students':
        return <ComingSoonView title="Data Siswa" />;
      case 'attendance':
        return <ComingSoonView title="Absensi" />;
      case 'savings':
        return <ComingSoonView title="Tabungan" />;
      case 'grades':
        return <ComingSoonView title="Penilaian" />;
      case 'habits':
        return <ComingSoonView title="7 KAIH" />;
      case 'behavior':
        return <ComingSoonView title="Perilaku" />;
      case 'journal':
        return <ComingSoonView title="Jurnal Guru" />;
      case 'report-card':
        return <ComingSoonView title="Rapor" />;
      case 'settings':
        return <ComingSoonView title="Pengaturan" />;
      default:
        return <DashboardView db={db} />;
    }
  };

  if (!db || !fileHandle) {
    return <WelcomeView onDatabaseLoaded={handleDatabaseLoaded} />;
  }

  return (
    <Layout
      fileName={fileHandle.name}
      isDirty={isDirty}
      onSave={handleSave}
      isSaving={isSaving}
      currentView={currentView}
      onSelectView={setCurrentView}
    >
      {renderCurrentView()}
    </Layout>
  );
};

export default App;
