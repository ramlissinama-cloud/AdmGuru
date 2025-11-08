
export type ViewType = 'dashboard' | 'students' | 'attendance' | 'savings' | 'grades' | 'habits' | 'behavior' | 'journal' | 'report-card' | 'settings';

export interface Student {
  id: string;
  nis: string;
  nisn: string;
  fullName: string;
  birthPlace: string;
  birthDate: string; // YYYY-MM-DD
  parentName: string;
  address: string;
}

export type AttendanceStatus = 'Sakit' | 'Izin' | 'Alfa';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface SavingTransaction {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  type: 'Setor' | 'Tarik';
  amount: number;
}

export interface Subject {
  id: string;
  name: string;
  kkm: number;
}

export type GradeType = 'Formatif' | 'Sumatif' | 'PTS' | 'PAS';

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  gradeType: GradeType;
  value: number;
}

export const KAIH_HABITS = ['Bangun Pagi', 'Ibadah', 'Olahraga', 'Makan Sehat', 'Gemar Belajar', 'Bermasyarakat', 'Tidur Cepat'] as const;
export type KaihHabit = typeof KAIH_HABITS[number];

export interface KaihRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD or YYYY-WW for weekly
  checkedHabits: KaihHabit[];
}

export interface BehaviorRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  type: 'Positif' | 'Negatif';
  description: string;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  subjectOrActivity: string;
  description: string;
  reflection: string;
}

export interface AppSettings {
  schoolName: string;
  npsn: string;
  schoolAddress: string;
  headmasterName: string;
  headmasterNip: string;
  teacherName: string;
  teacherNip: string;
  reportCardCity: string;
  reportCardDate: string;
  academicYear: string;
  semester: 'Ganjil' | 'Genap';
}

export interface AppDatabase {
  dbInfo: {
    academicYear: string;
    className: string;
  };
  settings: AppSettings;
  students: Student[];
  attendance: AttendanceRecord[];
  savings: SavingTransaction[];
  subjects: Subject[];
  grades: Grade[];
  kaih: KaihRecord[];
  behavior: BehaviorRecord[];
  journal: JournalEntry[];
}
