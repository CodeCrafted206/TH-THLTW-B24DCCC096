import React, { useState } from 'react';
import { Button, Card, Col, Form, Input, Row, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { QuyetDinhTotNghiep, SoVanBang, ThongTinVanBang, TruongThongTinTuyChinh } from '../types';

interface ThongTinVanBangTabProps {
	danhSachSo: SoVanBang[];
	danhSachQuyetDinh: QuyetDinhTotNghiep[];
	danhSachTruong: TruongThongTinTuyChinh[];
	danhSachVanBang: ThongTinVanBang[];
	getNextSoVaoSo: (soVanBangId: string) => number;
	onAddVanBang: (values: {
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
	}) => void;
}

const ThongTinVanBangTab: React.FC<ThongTinVanBangTabProps> = ({
	danhSachSo,
	danhSachQuyetDinh,
	danhSachTruong,
	danhSachVanBang,
	getNextSoVaoSo,
	onAddVanBang,
}) => {
	const [form] = Form.useForm();
	const [soVanBangId, setSoVanBangId] = useState<string>('');

	const danhSachQuyetDinhTheoSo = danhSachQuyetDinh.filter((item) => item.soVanBangId === soVanBangId);
	const soVaoSoTiepTheo = soVanBangId ? getNextSoVaoSo(soVanBangId) : 0;

	const columns: ColumnsType<ThongTinVanBang> = [
		{
			title: 'Số vào sổ',
			dataIndex: 'soVaoSo',
			key: 'soVaoSo',
			width: 120,
		},
		{
			title: 'Số hiệu văn bằng',
			dataIndex: 'soHieuVanBang',
			key: 'soHieuVanBang',
			width: 180,
		},
		{
			title: 'Mã sinh viên',
			dataIndex: 'maSinhVien',
			key: 'maSinhVien',
			width: 160,
		},
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			key: 'hoTen',
			width: 180,
		},
		{
			title: 'Ngày sinh',
			dataIndex: 'ngaySinh',
			key: 'ngaySinh',
			width: 140,
		},
		{
			title: 'Quyết định',
			key: 'quyetDinh',
			width: 160,
			render: (_, record) => {
				const quyetDinh = danhSachQuyetDinh.find((item) => item.id === record.quyetDinhId);
				return quyetDinh ? quyetDinh.soQuyetDinh : '';
			},
		},
		{
			title: 'Thông tin thêm',
			key: 'thongTinThem',
			render: (_, record) => (
				<Space wrap>
					{record.truongThongTinThem.map((item) => (
						<Tag key={item.fieldId}>
							{item.tenTruong}: {item.giaTri || 'Chưa nhập'}
						</Tag>
					))}
				</Space>
			),
		},
	];

	const renderInputTheoKieuDuLieu = (field: TruongThongTinTuyChinh) => {
		if (field.kieuDuLieu === 'date') {
			return <Input type='date' />;
		}

		return (
			<Input
				placeholder={field.kieuDuLieu === 'number' ? 'Nhập số' : 'Nhập nội dung'}
				type={field.kieuDuLieu === 'number' ? 'number' : 'text'}
			/>
		);
	};

	const handleFinish = (values: any) => {
		const truongThongTinThem = danhSachTruong.map((field) => {
			return {
				fieldId: field.id,
				tenTruong: field.tenTruong,
				maTruong: field.maTruong,
				kieuDuLieu: field.kieuDuLieu,
				giaTri: values[field.maTruong] || '',
			};
		});

		onAddVanBang({
			soVanBangId: values.soVanBangId,
			quyetDinhId: values.quyetDinhId,
			soHieuVanBang: values.soHieuVanBang,
			maSinhVien: values.maSinhVien,
			hoTen: values.hoTen,
			ngaySinh: values.ngaySinh,
			truongThongTinThem,
		});

		form.resetFields();
		setSoVanBangId('');
	};

	return (
		<Row gutter={16}>
			<Col xs={24} lg={11}>
				<Card title='Thêm thông tin văn bằng'>
					<Form form={form} layout='vertical' onFinish={handleFinish}>
						<Form.Item
							label='Sổ văn bằng'
							name='soVanBangId'
							rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
						>
							<Select
								placeholder='Chọn sổ văn bằng'
								onChange={(value) => {
									setSoVanBangId(value);
									form.setFieldsValue({ quyetDinhId: undefined });
								}}
							>
								{danhSachSo.map((item) => (
									<Select.Option key={item.id} value={item.id}>
										{item.tenSo} {item.nam}
									</Select.Option>
								))}
							</Select>
						</Form.Item>

						<Form.Item label='Số vào sổ'>
							<Input value={soVaoSoTiepTheo || ''} disabled />
						</Form.Item>

						<Form.Item
							label='Quyết định tốt nghiệp'
							name='quyetDinhId'
							rules={[{ required: true, message: 'Vui lòng chọn quyết định tốt nghiệp' }]}
						>
							<Select placeholder='Chọn quyết định' disabled={!soVanBangId}>
								{danhSachQuyetDinhTheoSo.map((item) => (
									<Select.Option key={item.id} value={item.id}>
										{item.soQuyetDinh}
									</Select.Option>
								))}
							</Select>
						</Form.Item>

						<Form.Item
							label='Số hiệu văn bằng'
							name='soHieuVanBang'
							rules={[{ required: true, message: 'Vui lòng nhập số hiệu văn bằng' }]}
						>
							<Input placeholder='Ví dụ: VB-2026-001' />
						</Form.Item>

						<Form.Item
							label='Mã sinh viên'
							name='maSinhVien'
							rules={[{ required: true, message: 'Vui lòng nhập mã sinh viên' }]}
						>
							<Input placeholder='Ví dụ: B20DCCN001' />
						</Form.Item>

						<Form.Item label='Họ tên' name='hoTen' rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
							<Input placeholder='Ví dụ: Nguyễn Văn A' />
						</Form.Item>

						<Form.Item
							label='Ngày sinh'
							name='ngaySinh'
							rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
						>
							<Input type='date' />
						</Form.Item>

						{danhSachTruong.map((field) => (
							<Form.Item
								key={field.id}
								label={field.tenTruong}
								name={field.maTruong}
								rules={[{ required: true, message: `Vui lòng nhập ${field.tenTruong}` }]}
							>
								{renderInputTheoKieuDuLieu(field)}
							</Form.Item>
						))}

						<Button
							type='primary'
							htmlType='submit'
							disabled={danhSachSo.length === 0 || danhSachQuyetDinh.length === 0}
						>
							Thêm văn bằng
						</Button>
					</Form>
				</Card>
			</Col>

			<Col xs={24} lg={13}>
				<Card title='Danh sách thông tin văn bằng'>
					<Table
						rowKey='id'
						columns={columns}
						dataSource={danhSachVanBang}
						pagination={{ pageSize: 5 }}
						scroll={{ x: 1200 }}
					/>
				</Card>
			</Col>
		</Row>
	);
};

export default ThongTinVanBangTab;
