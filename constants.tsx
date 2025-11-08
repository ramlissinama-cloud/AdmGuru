
import React from 'react';
import type { ViewType } from './types';
import { LayoutDashboard, Users, CalendarCheck, PiggyBank, GraduationCap, Star, Scale, BookOpen, FileText, Settings } from 'lucide-react';

interface MenuItem {
  id: ViewType;
  label: string;
  icon: React.ReactElement;
}

export const MENU_ITEMS: MenuItem[] = [
  { id: 'dashboard', label: 'Beranda', icon: <LayoutDashboard size={20} /> },
  { id: 'students', label: 'Data Siswa', icon: <Users size={20} /> },
  { id: 'attendance', label: 'Absensi', icon: <CalendarCheck size={20} /> },
  { id: 'savings', label: 'Tabungan', icon: <PiggyBank size={20} /> },
  { id: 'grades', label: 'Penilaian', icon: <GraduationCap size={20} /> },
  { id: 'habits', label: '7 KAIH', icon: <Star size={20} /> },
  { id: 'behavior', label: 'Perilaku', icon: <Scale size={20} /> },
  { id: 'journal', label: 'Jurnal Guru', icon: <BookOpen size={20} /> },
  { id: 'report-card', label: 'Rapor', icon: <FileText size={20} /> },
  { id: 'settings', label: 'Pengaturan', icon: <Settings size={20} /> },
];

export const APP_NAME = "AdminKelas Offline";