import React, { useState } from 'react';
import { Button, Card, Col, Descriptions, Form, Input, Row, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { QuyetDinhTotNghiep, SoVanBang, ThongTinVanBang, TimKiemVanBangForm } from '../types';

interface TraCuuVanBangTabProps {
	danhSachQuyetDinh: QuyetDinhTotNghiep[];
	danhSachSo: SoVanBang[];
	onSearch: (values: TimKiemVanBangForm) => ThongTinVanBang[];
}

const TraCuuVanBangTab: React.FC<TraCuuVanBangTabProps> = ({ danhSachQuyetDinh, danhSachSo, onSearch }) => {
	const [form] = Form.useForm();
	const [ketQua, setKetQua] = useState<ThongTinVanBang[]>([]);
	const [vanBangDuocChon, setVanBangDuocChon] = useState<ThongTinVanBang | null>(null);

	const columns: ColumnsType<ThongTinVanBang> = [
		{
			title: 'Số hiệu văn bằng',
			dataIndex: 'soHieuVanBang',
			key: 'soHieuVanBang',
			width: 180,
		},
		{
			title: 'Số vào sổ',
			dataIndex: 'soVaoSo',
			key: 'soVaoSo',
			width: 120,
		},
		{
			title: 'Mã sinh viên',
			dataIndex: 'maSinhVien',
			key: 'maSinhVien',
			width: 150,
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
			title: 'Thao tác',
			key: 'action',
			width: 130,
			render: (_, record) => (
				<Button size='small' onClick={() => setVanBangDuocChon(record)}>
					Xem chi tiết
				</Button>
			),
		},
	];

	const handleFinish = (values: any) => {
		const ketQuaTimKiem = onSearch({
			soHieuVanBang: values.soHieuVanBang || '',
			soVaoSo: values.soVaoSo || '',
			maSinhVien: values.maSinhVien || '',
			hoTen: values.hoTen || '',
			ngaySinh: values.ngaySinh || '',
		});

		setKetQua(ketQuaTimKiem);
		setVanBangDuocChon(ketQuaTimKiem[0] || null);
	};

	const quyetDinhDuocChon = vanBangDuocChon
		? danhSachQuyetDinh.find((item) => item.id === vanBangDuocChon.quyetDinhId)
		: null;

	const soVanBangDuocChon = vanBangDuocChon ? danhSachSo.find((item) => item.id === vanBangDuocChon.soVanBangId) : null;

	return (
		<Row gutter={16}>
			<Col xs={24} lg={9}>
				<Card title='Tra cứu văn bằng'>
					<Form form={form} layout='vertical' onFinish={handleFinish}>
						<Form.Item label='Số hiệu văn bằng' name='soHieuVanBang'>
							<Input placeholder='Nhập số hiệu văn bằng' />
						</Form.Item>

						<Form.Item label='Số vào sổ' name='soVaoSo'>
							<Input placeholder='Nhập số vào sổ' />
						</Form.Item>

						<Form.Item label='Mã sinh viên' name='maSinhVien'>
							<Input placeholder='Nhập mã sinh viên' />
						</Form.Item>

						<Form.Item label='Họ tên' name='hoTen'>
							<Input placeholder='Nhập họ tên' />
						</Form.Item>

						<Form.Item label='Ngày sinh' name='ngaySinh'>
							<Input type='date' />
						</Form.Item>

						<Space>
							<Button type='primary' htmlType='submit'>
								Tìm kiếm
							</Button>

							<Button
								onClick={() => {
									form.resetFields();
									setKetQua([]);
									setVanBangDuocChon(null);
								}}
							>
								Làm mới
							</Button>
						</Space>
					</Form>

					<div style={{ marginTop: 16 }}>
						<Tag color='orange'>Cần nhập ít nhất 2 tham số để tra cứu</Tag>
					</div>
				</Card>
			</Col>

			<Col xs={24} lg={15}>
				<Card title={`Kết quả tra cứu (${ketQua.length})`}>
					<Table
						rowKey='id'
						columns={columns}
						dataSource={ketQua}
						pagination={{ pageSize: 5 }}
						locale={{ emptyText: 'Chưa có dữ liệu tra cứu' }}
						scroll={{ x: 900 }}
					/>
				</Card>

				{vanBangDuocChon ? (
					<Card title='Chi tiết văn bằng' style={{ marginTop: 16 }}>
						<Descriptions bordered column={1} size='small'>
							<Descriptions.Item label='Số vào sổ'>{vanBangDuocChon.soVaoSo}</Descriptions.Item>
							<Descriptions.Item label='Số hiệu văn bằng'>{vanBangDuocChon.soHieuVanBang}</Descriptions.Item>
							<Descriptions.Item label='Mã sinh viên'>{vanBangDuocChon.maSinhVien}</Descriptions.Item>
							<Descriptions.Item label='Họ tên'>{vanBangDuocChon.hoTen}</Descriptions.Item>
							<Descriptions.Item label='Ngày sinh'>{vanBangDuocChon.ngaySinh}</Descriptions.Item>
							<Descriptions.Item label='Sổ văn bằng'>
								{soVanBangDuocChon ? `${soVanBangDuocChon.tenSo} ${soVanBangDuocChon.nam}` : ''}
							</Descriptions.Item>
							<Descriptions.Item label='Quyết định tốt nghiệp'>
								{quyetDinhDuocChon?.soQuyetDinh || ''}
							</Descriptions.Item>
							<Descriptions.Item label='Ngày ban hành quyết định'>
								{quyetDinhDuocChon?.ngayBanHanh || ''}
							</Descriptions.Item>
							<Descriptions.Item label='Trích yếu quyết định'>{quyetDinhDuocChon?.trichYeu || ''}</Descriptions.Item>
							<Descriptions.Item label='Tổng lượt tra cứu của quyết định'>
								{quyetDinhDuocChon?.tongLuotTraCuu || 0}
							</Descriptions.Item>
							<Descriptions.Item label='Thông tin cấu hình thêm'>
								<Space wrap>
									{vanBangDuocChon.truongThongTinThem.map((item) => (
										<Tag key={item.fieldId}>
											{item.tenTruong}: {item.giaTri}
										</Tag>
									))}
								</Space>
							</Descriptions.Item>
						</Descriptions>
					</Card>
				) : null}
			</Col>
		</Row>
	);
};

export default TraCuuVanBangTab;
