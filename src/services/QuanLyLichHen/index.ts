import { AppData, DichVu, LichHen, NhanVien, DanhGia } from '../../pages/QuanLyLichHen/types';
// ID incremental, no dep

const STORAGE_KEY = 'lichHenData';

const getData = (): AppData => {
  if (typeof window === 'undefined') return { nhanVien: [], dichVu: [], lichHen: [], danhGia: [] };
  const str = localStorage.getItem(STORAGE_KEY);
  return str ? JSON.parse(str) : {
    nhanVien: [
      { id: '1', name: 'NV1 - Cắt tóc', specialty: 'Cắt tóc nam', maxSlotsPerDay: 10, workingHours: [{day:1,from:'09:00',to:'17:00'}, {day:2,from:'09:00',to:'17:00'}] },
      { id: '2', name: 'NV2 - Spa', specialty: 'Massage', maxSlotsPerDay: 6, workingHours: [{day:3,from:'10:00',to:'18:00'}] },
      // 8 NV mẫu...
      { id: '10', name: 'NV10 - Sửa xe', specialty: 'Sửa chữa', maxSlotsPerDay: 4, workingHours: [{day:5,from:'08:00',to:'16:00'}] }
    ],
    dichVu: [
      { id: 'd1', name: 'Cắt tóc cơ bản', price: 100000, durationMin: 30 },
      { id: 'd2', name: 'Massage thư giãn', price: 300000, durationMin: 60 },
      // 8 DV mẫu...
      { id: 'd10', name: 'Khám tổng quát', price: 500000, durationMin: 45 }
    ],
lichHen: [
      // 20 mẫu lichHen random cho test
      { id: 'lh1', customerName: 'Nguyễn Văn A', phone: '0901234567', nhanVienId: '1', dichVuId: 'd1', date: '2024-04-15', timeStart: '09:00', status: 'completed' as const },
      { id: 'lh2', customerName: 'Trần Thị B', phone: '0912345678', nhanVienId: '2', dichVuId: 'd2', date: '2024-04-15', timeStart: '10:30', status: 'confirmed' as const },
      { id: 'lh3', customerName: 'Lê Văn C', phone: '0923456789', nhanVienId: '1', dichVuId: 'd1', date: '2024-04-16', timeStart: '14:00', status: 'pending' as const },
      { id: 'lh4', customerName: 'Phạm Thị D', phone: '0934567890', nhanVienId: '2', dichVuId: 'd10', date: '2024-04-16', timeStart: '15:00', status: 'cancelled' as const },
      { id: 'lh5', customerName: 'Hoàng Văn E', phone: '0945678901', nhanVienId: '1', dichVuId: 'd2', date: '2024-04-17', timeStart: '11:00', status: 'completed' as const },
      // Thêm 15 lh nữa tương tự...
      { id: 'lh20', customerName: 'Vũ Thị T', phone: '0999999999', nhanVienId: '10', dichVuId: 'd10', date: '2024-04-20', timeStart: '09:30', status: 'pending' as const }
    ].concat(Array.from({length: 15}, (_, i) => ({
      id: `lh${21+i}`,
      customerName: `Khách ${String.fromCharCode(65+i)}`,
      phone: `09${i.toString().padStart(8,'0')}`,
      nhanVienId: ['1','2'][i%2],
      dichVuId: ['d1','d2','d10'][i%3],
      date: `2024-04-${15+i%6 +1}`.padStart(10,'0'),
      timeStart: ['09:00','10:30','14:00','15:30'][i%4],
      status: (['completed','confirmed','pending','cancelled'] as const)[i%4]
    }))),
    danhGia: [
      { id: 'dg1', lichHenId: 'lh1', stars: 5, comment: 'Tuyệt vời!' },
      { id: 'dg2', lichHenId: 'lh5', stars: 4, comment: 'Tốt lắm', nhanVienReply: 'Cảm ơn bạn!' },
      { id: 'dg3', lichHenId: 'lh2', stars: 3, comment: 'Bình thường' },
      // 2 dg nữa...
      { id: 'dg5', lichHenId: 'lh20', stars: 5, comment: 'Rất hài lòng' }
    ]
  };
};

const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getNhanVienList = async (): Promise<NhanVien[]> => getData().nhanVien;

export const createNhanVien = async (nv: Omit<NhanVien, 'id'>): Promise<NhanVien> => {
  const data = getData();
  const newNv: NhanVien = { id: (Date.now() + Math.random()).toString().slice(-8), ...nv };
  data.nhanVien.push(newNv);
  saveData(data);
  return newNv;
};

export const updateNhanVien = async (id: string, nv: Partial<NhanVien>): Promise<NhanVien | null> => {
  const data = getData();
  const index = data.nhanVien.findIndex(n => n.id === id);
  if (index === -1) return null;
  data.nhanVien[index] = { ...data.nhanVien[index], ...nv };
  saveData(data);
  return data.nhanVien[index];
};

export const deleteNhanVien = async (id: string): Promise<boolean> => {
  const data = getData();
  data.nhanVien = data.nhanVien.filter(n => n.id !== id);
  data.lichHen = data.lichHen.filter(l => l.nhanVienId !== id);
  const lichHenIds = new Set(data.lichHen.map(l => l.id));
  data.danhGia = data.danhGia.filter(d => lichHenIds.has(d.lichHenId));
  saveData(data);
  return true;
};

// Tương tự cho DichVu
export const getDichVuList = async (): Promise<DichVu[]> => getData().dichVu;

export const createDichVu = async (dv: Omit<DichVu, 'id'>): Promise<DichVu> => {
  const data = getData();
  const newDv: DichVu = { id: (Date.now() + Math.random()).toString().slice(-8), ...dv };
  data.dichVu.push(newDv);
  saveData(data);
  return newDv;
};

export const updateDichVu = async (id: string, dv: Partial<DichVu>): Promise<DichVu | null> => {
  const data = getData();
  const index = data.dichVu.findIndex(d => d.id === id);
  if (index === -1) return null;
  data.dichVu[index] = { ...data.dichVu[index], ...dv };
  saveData(data);
  return data.dichVu[index];
};

export const deleteDichVu = async (id: string): Promise<boolean> => {
  const data = getData();
  data.dichVu = data.dichVu.filter(d => d.id !== id);
  data.lichHen = data.lichHen.filter(l => l.dichVuId !== id);
  const lichHenIds = new Set(data.lichHen.map(l => l.id));
  data.danhGia = data.danhGia.filter(d => lichHenIds.has(d.lichHenId));
  saveData(data);
  return true;
};

// LichHen
export const getLichHenList = async (): Promise<LichHen[]> => getData().lichHen;

export const createLichHen = async (lh: Omit<LichHen, 'id'>): Promise<LichHen> => {
  const data = getData();
  // Check phone uniqueness (optional enhancement)
  if (data.lichHen.some((existing: LichHen) => existing.phone === lh.phone)) {
    throw new Error('Số điện thoại đã có lịch hẹn khác');
  }
  const newLh: LichHen = { id: (Date.now() + Math.random()).toString().slice(-8), ...lh };
  data.lichHen.push(newLh);
  saveData(data);
  return newLh;
};

export const updateLichHenStatus = async (id: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled'): Promise<LichHen | null> => {
  const data = getData();
  const index = data.lichHen.findIndex(l => l.id === id);
  if (index === -1) return null;
  data.lichHen[index].status = status;
  saveData(data);
  return data.lichHen[index];
};

export const deleteLichHen = async (id: string): Promise<boolean> => {
  const data = getData();
  data.lichHen = data.lichHen.filter(l => l.id !== id);
  data.danhGia = data.danhGia.filter(d => d.lichHenId !== id);
  saveData(data);
  return true;
};

// DanhGia
export const getDanhGiaList = async (): Promise<DanhGia[]> => getData().danhGia;

export const createDanhGia = async (dg: Omit<DanhGia, 'id'>): Promise<DanhGia> => {
  const data = getData();
  const lichHen = data.lichHen.find(lh => lh.id === dg.lichHenId);
  if (!lichHen || lichHen.status !== 'completed') {
    throw new Error('Chi lich hen hoan thanh moi duoc danh gia');
  }
  if (data.danhGia.some(item => item.lichHenId === dg.lichHenId)) {
    throw new Error('Lich hen nay da duoc danh gia');
  }
  const newDg: DanhGia = { id: (Date.now() + Math.random()).toString().slice(-8), ...dg };
  data.danhGia.push(newDg);
  saveData(data);
  return newDg;
};

export const updateDanhGiaReply = async (id: string, reply: string): Promise<DanhGia | null> => {
  const data = getData();
  const index = data.danhGia.findIndex(d => d.id === id);
  if (index === -1) return null;
  data.danhGia[index].nhanVienReply = reply;
  saveData(data);
  return data.danhGia[index];
};

// Logic conflict check
export const checkConflict = async (nhanVienId: string, date: string, timeStart: string, durationMin: number): Promise<boolean> => {
  const data = getData();
  const nv = data.nhanVien.find(n => n.id === nhanVienId);
  if (!nv) return true; // NV không tồn = conflict

  // Check working hour
  const today = new Date(date).getDay();
  const wh = nv.workingHours.find(w => w.day === today);
  if (!wh) return true;
  const startMin = parseInt(timeStart.split(':')[0]) * 60 + parseInt(timeStart.split(':')[1]);
  const endMin = startMin + durationMin;
  const whStart = parseInt(wh.from.split(':')[0]) * 60 + parseInt(wh.from.split(':')[1]);
  const whEnd = parseInt(wh.to.split(':')[0]) * 60 + parseInt(wh.to.split(':')[1]);
  if (startMin < whStart || endMin > whEnd) return true;

  // Check slot count today
  const todayLh = data.lichHen.filter(l => l.nhanVienId === nhanVienId && l.date === date);
  if (todayLh.length >= nv.maxSlotsPerDay) return true;

  // Check time overlap
  for (const lh of todayLh) {
    const lhStart = parseInt(lh.timeStart.split(':')[0]) * 60 + parseInt(lh.timeStart.split(':')[1]);
    const dvDuration = data.dichVu.find(d => d.id === lh.dichVuId)?.durationMin || 30;
    const lhEnd = lhStart + dvDuration;
    if (startMin < lhEnd && endMin > lhStart) return true;
  }
  return false; // No conflict
};

// Revenue calc helper
export const getRevenueByNhanVien = async (nvId: string): Promise<number> => {
  const data = getData();
  const dvMap = new Map(data.dichVu.map(d => [d.id, d.price]));
  return data.lichHen
    .filter(l => l.nhanVienId === nvId && l.status === 'completed')
    .reduce((sum, l) => sum + (dvMap.get(l.dichVuId) || 0), 0);
};

