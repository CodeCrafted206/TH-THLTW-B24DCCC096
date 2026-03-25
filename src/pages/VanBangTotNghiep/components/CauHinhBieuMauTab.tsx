import React, { useState } from 'react';
import { Button, Card, Col, Form, Input, Popconfirm, Row, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { TruongThongTinTuyChinh } from '../types';

interface CauHinhBieuMauTabProps {
	danhSachTruong: TruongThongTinTuyChinh[];
	onAddField: (values: { tenTruong: string; maTruong: string; kieuDuLieu: 'string' | 'number' | 'date' }) => void;
	onUpdateField: (
		id: string,
		values: {
			tenTruong: string;
			maTruong: string;
			kieuDuLieu: 'string' | 'number' | 'date';
		},
	) => void;
	onDeleteField: (id: string) => void;
}

const CauHinhBieuMauTab: React.FC<CauHinhBieuMauTabProps> = ({
	danhSachTruong,
	onAddField,
	onUpdateField,
	onDeleteField,
}) => {
	const [form] = Form.useForm();
	const [editingId, setEditingId] = useState<string>('');

	const columns: ColumnsType<TruongThongTinTuyChinh> = [
		{
			title: 'Tên trường',
			dataIndex: 'tenTruong',
			key: 'tenTruong',
		},
		{
			title: 'Mã trường',
			dataIndex: 'maTruong',
			key: 'maTruong',
			width: 180,
		},
		{
			title: 'Kiểu dữ liệu',
			key: 'kieuDuLieu',
			width: 140,
			render: (_, record) => <Tag color='blue'>{record.kieuDuLieu}</Tag>,
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 170,
			render: (_, record) => (
				<Space>
					<Button
						size='small'
						onClick={() => {
							setEditingId(record.id);
							form.setFieldsValue({
								tenTruong: record.tenTruong,
								maTruong: record.maTruong,
								kieuDuLieu: record.kieuDuLieu,
							});
						}}
					>
						Sửa
					</Button>

					<Popconfirm title='Bạn có chắc muốn xóa trường này không?' onConfirm={() => onDeleteField(record.id)}>
						<Button danger size='small'>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const handleFinish = (values: any) => {
		const formValues = {
			tenTruong: values.tenTruong,
			maTruong: values.maTruong,
			kieuDuLieu: values.kieuDuLieu,
		};

		if (editingId) {
			onUpdateField(editingId, formValues);
		} else {
			onAddField(formValues);
		}

		form.resetFields();
		setEditingId('');
	};

	return (
		<Row gutter={16}>
			<Col xs={24} lg={10}>
				<Card title='Cấu hình biểu mẫu phụ lục'>
					<Form form={form} layout='vertical' onFinish={handleFinish}>
						<Form.Item
							label='Tên trường'
							name='tenTruong'
							rules={[{ required: true, message: 'Vui lòng nhập tên trường' }]}
						>
							<Input placeholder='Ví dụ: Dân tộc' />
						</Form.Item>

						<Form.Item
							label='Mã trường'
							name='maTruong'
							rules={[{ required: true, message: 'Vui lòng nhập mã trường' }]}
						>
							<Input placeholder='Ví dụ: danToc' />
						</Form.Item>

						<Form.Item
							label='Kiểu dữ liệu'
							name='kieuDuLieu'
							rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu' }]}
						>
							<Select placeholder='Chọn kiểu dữ liệu'>
								<Select.Option value='string'>String</Select.Option>
								<Select.Option value='number'>Number</Select.Option>
								<Select.Option value='date'>Date</Select.Option>
							</Select>
						</Form.Item>

						<Space>
							<Button type='primary' htmlType='submit'>
								{editingId ? 'Cập nhật trường' : 'Thêm trường'}
							</Button>

							{editingId ? (
								<Button
									onClick={() => {
										setEditingId('');
										form.resetFields();
									}}
								>
									Hủy sửa
								</Button>
							) : null}
						</Space>
					</Form>
				</Card>
			</Col>

			<Col xs={24} lg={14}>
				<Card title='Danh sách trường đã cấu hình'>
					<Table rowKey='id' columns={columns} dataSource={danhSachTruong} pagination={false} />
				</Card>
			</Col>
		</Row>
	);
};

export default CauHinhBieuMauTab;
