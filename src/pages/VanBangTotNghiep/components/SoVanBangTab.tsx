import React from 'react';
import { Button, Card, Col, Form, Input, Row, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { SoVanBang } from '../types';

interface SoVanBangTabProps {
	danhSachSo: SoVanBang[];
	onAddSoVanBang: (values: { nam: number; tenSo: string; ngayMoSo: string }) => void;
}

const SoVanBangTab: React.FC<SoVanBangTabProps> = ({ danhSachSo, onAddSoVanBang }) => {
	const [form] = Form.useForm();

	const columns: ColumnsType<SoVanBang> = [
		{
			title: 'Năm',
			dataIndex: 'nam',
			key: 'nam',
			width: 120,
		},
		{
			title: 'Tên sổ',
			dataIndex: 'tenSo',
			key: 'tenSo',
		},
		{
			title: 'Ngày mở sổ',
			dataIndex: 'ngayMoSo',
			key: 'ngayMoSo',
			width: 160,
		},
		{
			title: 'Ghi chú',
			key: 'ghiChu',
			width: 220,
			render: () => <Tag color='blue'>Số vào sổ sẽ bắt đầu từ 1</Tag>,
		},
	];

	const handleFinish = (values: any) => {
		onAddSoVanBang({
			nam: Number(values.nam),
			tenSo: values.tenSo,
			ngayMoSo: values.ngayMoSo,
		});

		form.resetFields();
	};

	return (
		<Row gutter={16}>
			<Col xs={24} lg={10}>
				<Card title='Tạo sổ văn bằng mới'>
					<Form form={form} layout='vertical' onFinish={handleFinish}>
						<Form.Item
							label='Năm mở sổ'
							name='nam'
							rules={[
								{ required: true, message: 'Vui lòng nhập năm mở sổ' },
								{ pattern: /^[0-9]{4}$/, message: 'Năm phải gồm 4 chữ số' },
							]}
						>
							<Input placeholder='Ví dụ: 2026' />
						</Form.Item>

						<Form.Item
							label='Tên sổ'
							name='tenSo'
							initialValue='Sổ văn bằng tốt nghiệp'
							rules={[{ required: true, message: 'Vui lòng nhập tên sổ' }]}
						>
							<Input placeholder='Nhập tên sổ' />
						</Form.Item>

						<Form.Item
							label='Ngày mở sổ'
							name='ngayMoSo'
							rules={[{ required: true, message: 'Vui lòng chọn ngày mở sổ' }]}
						>
							<Input type='date' />
						</Form.Item>

						<Button type='primary' htmlType='submit'>
							Thêm sổ văn bằng
						</Button>
					</Form>
				</Card>
			</Col>

			<Col xs={24} lg={14}>
				<Card title='Danh sách sổ văn bằng'>
					<Table rowKey='id' columns={columns} dataSource={danhSachSo} pagination={false} />
				</Card>
			</Col>
		</Row>
	);
};

export default SoVanBangTab;
