
import type { AppDatabase } from '../types';

export const createNewDatabaseFile = async (db: AppDatabase): Promise<{ fileHandle: FileSystemFileHandle, db: AppDatabase } | null> => {
  try {
    // FIX: Cast window to any to access File System Access API which may not be in default TS DOM types.
    const fileHandle = await (window as any).showSaveFilePicker({
      suggestedName: `Kelas_${db.dbInfo.className.replace(' ', '_')}_${db.dbInfo.academicYear.replace('/', '-')}.json`,
      types: [{
        description: 'AdminKelas Database',
        accept: { 'application/json': ['.json'] },
      }],
    });
    const writable = await fileHandle.createWritable();
    await writable.write(JSON.stringify(db, null, 2));
    await writable.close();
    return { fileHandle, db };
  } catch (err) {
    console.error('Error creating new database file:', err);
    return null;
  }
};

export const openDatabaseFile = async (): Promise<{ fileHandle: FileSystemFileHandle, db: AppDatabase } | null> => {
  try {
    // FIX: Cast window to any to access File System Access API which may not be in default TS DOM types.
    const [fileHandle] = await (window as any).showOpenFilePicker({
      types: [{
        description: 'AdminKelas Database',
        accept: { 'application/json': ['.json'] },
      }],
      multiple: false,
    });
    const file = await fileHandle.getFile();
    const contents = await file.text();
    const db = JSON.parse(contents) as AppDatabase;
    return { fileHandle, db };
  } catch (err) {
    console.error('Error opening database file:', err);
    return null;
  }
};

export const saveDatabaseFile = async (fileHandle: FileSystemFileHandle, db: AppDatabase): Promise<boolean> => {
  try {
    const writable = await fileHandle.createWritable();
    await writable.write(JSON.stringify(db, null, 2));
    await writable.close();
    return true;
  } catch (err) {
    console.error('Error saving database file:', err);
    return false;
  }
};
