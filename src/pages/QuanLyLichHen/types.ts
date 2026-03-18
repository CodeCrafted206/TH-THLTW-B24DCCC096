export type LichHenStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface WorkingHour {
  day: number; // 0=Chủ Nhật, 1=Thứ 2, ..., 6=Thứ 7
  from: string; // '09:00'
  to: string; // '17:00'
}

export interface NhanVien {
  id: string;
  name: string;
  specialty: string;
  maxSlotsPerDay: number;
  workingHours: WorkingHour[];
}

export interface DichVu {
  id: string;
  name: string;
  price: number;
  durationMin: number;
}

export interface LichHen {
  id: string;
  customerName: string;
  phone: string;
  nhanVienId: string;
  dichVuId: string;
  date: string; // '2024-01-01'
  timeStart: string; // '09:00'
  status: LichHenStatus;
}

export interface DanhGia {
  id: string;
  lichHenId: string;
  stars: number; // 1-5
  comment: string;
  nhanVienReply?: string;
}

export interface AppData {
  nhanVien: NhanVien[];
  dichVu: DichVu[];
  lichHen: LichHen[];
  danhGia: DanhGia[];
}

