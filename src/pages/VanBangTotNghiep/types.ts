export type KieuDuLieuTruong = 'string' | 'number' | 'date';

export interface SoVanBang {
	id: string;
	nam: number;
	tenSo: string;
	ngayMoSo: string;
}

export interface QuyetDinhTotNghiep {
	id: string;
	soQuyetDinh: string;
	ngayBanHanh: string;
	trichYeu: string;
	soVanBangId: string;
	tongLuotTraCuu: number;
}

export interface TruongThongTinTuyChinh {
	id: string;
	tenTruong: string;
	maTruong: string;
	kieuDuLieu: KieuDuLieuTruong;
}

export interface GiaTriTruongTuyChinh {
	fieldId: string;
	tenTruong: string;
	maTruong: string;
	kieuDuLieu: KieuDuLieuTruong;
	giaTri: string;
}

export interface ThongTinVanBang {
	id: string;
	soVanBangId: string;
	quyetDinhId: string;
	soVaoSo: number;
	soHieuVanBang: string;
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
	truongThongTinThem: GiaTriTruongTuyChinh[];
}

export interface TimKiemVanBangForm {
	soHieuVanBang: string;
	soVaoSo: string;
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
}
