import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { message, Tabs } from 'antd';
import CauHinhBieuMauTab from './components/CauHinhBieuMauTab';
import QuyetDinhTab from './components/QuyetDinhTab';
import SoVanBangTab from './components/SoVanBangTab';
import ThongTinVanBangTab from './components/ThongTinVanBangTab';
import TraCuuVanBangTab from './components/TraCuuVanBangTab';
import type {
	QuyetDinhTotNghiep,
	SoVanBang,
	ThongTinVanBang,
	TimKiemVanBangForm,
	TruongThongTinTuyChinh,
} from './types';

const VanBangTotNghiep: React.FC = () => {
	const [danhSachSo, setDanhSachSo] = useState<SoVanBang[]>([
		{
			id: 'so-2025',
			nam: 2025,
			tenSo: 'Sổ văn bằng tốt nghiệp',
			ngayMoSo: '2025-01-02',
		},
	]);

	const [danhSachQuyetDinh, setDanhSachQuyetDinh] = useState<QuyetDinhTotNghiep[]>([
		{
			id: 'qd-1',
			soQuyetDinh: '12/QD-DH',
			ngayBanHanh: '2025-03-10',
			trichYeu: 'Công nhận tốt nghiệp đợt 1 năm 2025',
			soVanBangId: 'so-2025',
			tongLuotTraCuu: 0,
		},
	]);

	const [danhSachTruong, setDanhSachTruong] = useState<TruongThongTinTuyChinh[]>([
		{
			id: 'field-1',
			tenTruong: 'Dân tộc',
			maTruong: 'danToc',
			kieuDuLieu: 'string',
		},
		{
			id: 'field-2',
			tenTruong: 'Nơi sinh',
			maTruong: 'noiSinh',
			kieuDuLieu: 'string',
		},
		{
			id: 'field-3',
			tenTruong: 'Điểm trung bình',
			maTruong: 'diemTrungBinh',
			kieuDuLieu: 'number',
		},
	]);

	const [danhSachVanBang, setDanhSachVanBang] = useState<ThongTinVanBang[]>([
		{
			id: 'vb-1',
			soVanBangId: 'so-2025',
			quyetDinhId: 'qd-1',
			soVaoSo: 1,
			soHieuVanBang: 'VB-2025-001',
			maSinhVien: 'B20DCCN001',
			hoTen: 'Nguyen Van A',
			ngaySinh: '2002-08-15',
			truongThongTinThem: [
				{
					fieldId: 'field-1',
					tenTruong: 'Dân tộc',
					maTruong: 'danToc',
					kieuDuLieu: 'string',
					giaTri: 'Kinh',
				},
				{
					fieldId: 'field-2',
					tenTruong: 'Nơi sinh',
					maTruong: 'noiSinh',
					kieuDuLieu: 'string',
					giaTri: 'Ha Noi',
				},
				{
					fieldId: 'field-3',
					tenTruong: 'Điểm trung bình',
					maTruong: 'diemTrungBinh',
					kieuDuLieu: 'number',
					giaTri: '3.45',
				},
			],
		},
	]);

	const getNextSoVaoSo = (soVanBangId: string) => {
		const danhSachCungSo = danhSachVanBang.filter((item) => item.soVanBangId === soVanBangId);

		if (danhSachCungSo.length === 0) {
			return 1;
		}

		const soLonNhat = Math.max(...danhSachCungSo.map((item) => item.soVaoSo));
		return soLonNhat + 1;
	};

	const handleAddSoVanBang = (values: { nam: number; tenSo: string; ngayMoSo: string }) => {
		const daTonTaiNam = danhSachSo.some((item) => item.nam === values.nam);

		if (daTonTaiNam) {
			message.error('Mỗi năm chỉ được có một sổ văn bằng');
			return;
		}

		const soMoi: SoVanBang = {
			id: `so-${Date.now()}`,
			nam: values.nam,
			tenSo: values.tenSo,
			ngayMoSo: values.ngayMoSo,
		};

		setDanhSachSo([...danhSachSo, soMoi]);
		message.success('Đã thêm sổ văn bằng mới');
	};

	const handleAddQuyetDinh = (values: {
		soQuyetDinh: string;
		ngayBanHanh: string;
		trichYeu: string;
		soVanBangId: string;
	}) => {
		const quyetDinhMoi: QuyetDinhTotNghiep = {
			id: `qd-${Date.now()}`,
			soQuyetDinh: values.soQuyetDinh,
			ngayBanHanh: values.ngayBanHanh,
			trichYeu: values.trichYeu,
			soVanBangId: values.soVanBangId,
			tongLuotTraCuu: 0,
		};

		setDanhSachQuyetDinh([...danhSachQuyetDinh, quyetDinhMoi]);
		message.success('Đã thêm quyết định tốt nghiệp');
	};

	const handleAddField = (values: {
		tenTruong: string;
		maTruong: string;
		kieuDuLieu: 'string' | 'number' | 'date';
	}) => {
		const maTruongDaTonTai = danhSachTruong.some((item) => item.maTruong === values.maTruong);

		if (maTruongDaTonTai) {
			message.error('Mã trường đã tồn tại');
			return;
		}

		const truongMoi: TruongThongTinTuyChinh = {
			id: `field-${Date.now()}`,
			tenTruong: values.tenTruong,
			maTruong: values.maTruong,
			kieuDuLieu: values.kieuDuLieu,
		};

		setDanhSachTruong([...danhSachTruong, truongMoi]);
		message.success('Đã thêm trường thông tin');
	};

	const handleUpdateField = (
		id: string,
		values: {
			tenTruong: string;
			maTruong: string;
			kieuDuLieu: 'string' | 'number' | 'date';
		},
	) => {
		const maTruongDaTonTai = danhSachTruong.some((item) => item.maTruong === values.maTruong && item.id !== id);

		if (maTruongDaTonTai) {
			message.error('Mã trường đã tồn tại ở trường khác');
			return;
		}

		const danhSachTruongMoi = danhSachTruong.map((item) => {
			if (item.id === id) {
				return {
					...item,
					tenTruong: values.tenTruong,
					maTruong: values.maTruong,
					kieuDuLieu: values.kieuDuLieu,
				};
			}

			return item;
		});

		const danhSachVanBangMoi = danhSachVanBang.map((vanBang) => {
			return {
				...vanBang,
				truongThongTinThem: vanBang.truongThongTinThem.map((item) => {
					if (item.fieldId === id) {
						return {
							...item,
							tenTruong: values.tenTruong,
							maTruong: values.maTruong,
							kieuDuLieu: values.kieuDuLieu,
						};
					}

					return item;
				}),
			};
		});

		setDanhSachTruong(danhSachTruongMoi);
		setDanhSachVanBang(danhSachVanBangMoi);
		message.success('Đã cập nhật trường thông tin');
	};

	const handleDeleteField = (id: string) => {
		const danhSachTruongMoi = danhSachTruong.filter((item) => item.id !== id);

		const danhSachVanBangMoi = danhSachVanBang.map((vanBang) => {
			return {
				...vanBang,
				truongThongTinThem: vanBang.truongThongTinThem.filter((item) => item.fieldId !== id),
			};
		});

		setDanhSachTruong(danhSachTruongMoi);
		setDanhSachVanBang(danhSachVanBangMoi);
		message.success('Đã xóa trường thông tin');
	};

	const handleAddVanBang = (values: {
		soVanBangId: string;
		quyetDinhId: string;
		soHieuVanBang: string;
		maSinhVien: string;
		hoTen: string;
		ngaySinh: string;
		truongThongTinThem: {
			fieldId: string;
			tenTruong: string;
			maTruong: string;
			kieuDuLieu: 'string' | 'number' | 'date';
			giaTri: string;
		}[];
	}) => {
		const soHieuDaTonTai = danhSachVanBang.some((item) => item.soHieuVanBang === values.soHieuVanBang);

		if (soHieuDaTonTai) {
			message.error('Số hiệu văn bằng đã tồn tại');
			return;
		}

		const vanBangMoi: ThongTinVanBang = {
			id: `vb-${Date.now()}`,
			soVanBangId: values.soVanBangId,
			quyetDinhId: values.quyetDinhId,
			soVaoSo: getNextSoVaoSo(values.soVanBangId),
			soHieuVanBang: values.soHieuVanBang,
			maSinhVien: values.maSinhVien,
			hoTen: values.hoTen,
			ngaySinh: values.ngaySinh,
			truongThongTinThem: values.truongThongTinThem,
		};

		setDanhSachVanBang([...danhSachVanBang, vanBangMoi]);
		message.success('Đã thêm thông tin văn bằng');
	};

	const handleSearchVanBang = (values: TimKiemVanBangForm) => {
		const danhSachDieuKien = [
			values.soHieuVanBang,
			values.soVaoSo,
			values.maSinhVien,
			values.hoTen,
			values.ngaySinh,
		].filter((item) => item && item.trim() !== '');

		if (danhSachDieuKien.length < 2) {
			message.error('Cần nhập ít nhất 2 tham số để tra cứu');
			return [];
		}

		const ketQua = danhSachVanBang.filter((item) => {
			const dungSoHieu =
				!values.soHieuVanBang || item.soHieuVanBang.toLowerCase().includes(values.soHieuVanBang.toLowerCase());

			const dungSoVaoSo = !values.soVaoSo || String(item.soVaoSo) === values.soVaoSo;

			const dungMaSinhVien =
				!values.maSinhVien || item.maSinhVien.toLowerCase().includes(values.maSinhVien.toLowerCase());

			const dungHoTen = !values.hoTen || item.hoTen.toLowerCase().includes(values.hoTen.toLowerCase());

			const dungNgaySinh = !values.ngaySinh || item.ngaySinh === values.ngaySinh;

			return dungSoHieu && dungSoVaoSo && dungMaSinhVien && dungHoTen && dungNgaySinh;
		});

		const danhSachQuyetDinhCanTangLuot = Array.from(new Set(ketQua.map((item) => item.quyetDinhId)));

		const danhSachQuyetDinhMoi = danhSachQuyetDinh.map((item) => {
			if (danhSachQuyetDinhCanTangLuot.includes(item.id)) {
				return {
					...item,
					tongLuotTraCuu: item.tongLuotTraCuu + 1,
				};
			}

			return item;
		});

		setDanhSachQuyetDinh(danhSachQuyetDinhMoi);

		if (ketQua.length === 0) {
			message.warning('Không tìm thấy văn bằng phù hợp');
		} else {
			message.success(`Tìm thấy ${ketQua.length} văn bằng`);
		}

		return ketQua;
	};

	return (
		<PageContainer title='Quản lý sổ văn bằng tốt nghiệp' content='Trang sổ văn bằng tốt nghiệp.'>
			<Tabs defaultActiveKey='so-van-bang'>
				<Tabs.TabPane tab='Sổ văn bằng' key='so-van-bang'>
					<SoVanBangTab danhSachSo={danhSachSo} onAddSoVanBang={handleAddSoVanBang} />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Quyết định tốt nghiệp' key='quyet-dinh'>
					<QuyetDinhTab
						danhSachQuyetDinh={danhSachQuyetDinh}
						danhSachSo={danhSachSo}
						onAddQuyetDinh={handleAddQuyetDinh}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Cấu hình biểu mẫu' key='cau-hinh'>
					<CauHinhBieuMauTab
						danhSachTruong={danhSachTruong}
						onAddField={handleAddField}
						onUpdateField={handleUpdateField}
						onDeleteField={handleDeleteField}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Thông tin văn bằng' key='thong-tin-van-bang'>
					<ThongTinVanBangTab
						danhSachSo={danhSachSo}
						danhSachQuyetDinh={danhSachQuyetDinh}
						danhSachTruong={danhSachTruong}
						danhSachVanBang={danhSachVanBang}
						getNextSoVaoSo={getNextSoVaoSo}
						onAddVanBang={handleAddVanBang}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Tra cứu văn bằng' key='tra-cuu'>
					<TraCuuVanBangTab
						danhSachQuyetDinh={danhSachQuyetDinh}
						danhSachSo={danhSachSo}
						onSearch={handleSearchVanBang}
					/>
				</Tabs.TabPane>
			</Tabs>
		</PageContainer>
	);
};

export default VanBangTotNghiep;
