import React from 'react';
import { Button, Card, Col, Form, Input, Row, Select, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { QuyetDinhTotNghiep, SoVanBang } from '../types';

interface QuyetDinhTabProps {
	danhSachQuyetDinh: QuyetDinhTotNghiep[];
	danhSachSo: SoVanBang[];
	onAddQuyetDinh: (values: { soQuyetDinh: string; ngayBanHanh: string; trichYeu: string; soVanBangId: string }) => void;
}

const QuyetDinhTab: React.FC<QuyetDinhTabProps> = ({ danhSachQuyetDinh, danhSachSo, onAddQuyetDinh }) => {
	const [form] = Form.useForm();

	const columns: ColumnsType<QuyetDinhTotNghiep> = [
		{
			title: 'Số quyết định',
			dataIndex: 'soQuyetDinh',
			key: 'soQuyetDinh',
			width: 160,
		},
		{
			title: 'Ngày ban hành',
			dataIndex: 'ngayBanHanh',
			key: 'ngayBanHanh',
			width: 160,
		},
		{
			title: 'Trích yếu',
			dataIndex: 'trichYeu',
			key: 'trichYeu',
		},
		{
			title: 'Thuộc sổ văn bằng',
			key: 'soVanBangId',
			width: 220,
			render: (_, record) => {
				const soVanBang = danhSachSo.find((item) => item.id === record.soVanBangId);
				return soVanBang ? `${soVanBang.tenSo} ${soVanBang.nam}` : '';
			},
		},
		{
			title: 'Lượt tra cứu',
			key: 'tongLuotTraCuu',
			width: 140,
			render: (_, record) => <Tag color='green'>{record.tongLuotTraCuu}</Tag>,
		},
	];

	const handleFinish = (values: any) => {
		onAddQuyetDinh({
			soQuyetDinh: values.soQuyetDinh,
			ngayBanHanh: values.ngayBanHanh,
			trichYeu: values.trichYeu,
			soVanBangId: values.soVanBangId,
		});

		form.resetFields();
	};

	return (
		<Row gutter={16}>
			<Col xs={24} lg={10}>
				<Card title='Thêm quyết định tốt nghiệp'>
					<Form form={form} layout='vertical' onFinish={handleFinish}>
						<Form.Item
							label='Số quyết định'
							name='soQuyetDinh'
							rules={[{ required: true, message: 'Vui lòng nhập số quyết định' }]}
						>
							<Input placeholder='Ví dụ: 15/QD-DH' />
						</Form.Item>

						<Form.Item
							label='Ngày ban hành'
							name='ngayBanHanh'
							rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành' }]}
						>
							<Input type='date' />
						</Form.Item>

						<Form.Item
							label='Trích yếu'
							name='trichYeu'
							rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}
						>
							<Input.TextArea rows={3} placeholder='Ví dụ: Công nhận tốt nghiệp đợt 1 năm 2026' />
						</Form.Item>

						<Form.Item
							label='Quản lý trong sổ văn bằng'
							name='soVanBangId'
							rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
						>
							<Select placeholder='Chọn sổ văn bằng'>
								{danhSachSo.map((item) => (
									<Select.Option key={item.id} value={item.id}>
										{item.tenSo} {item.nam}
									</Select.Option>
								))}
							</Select>
						</Form.Item>

						<Button type='primary' htmlType='submit' disabled={danhSachSo.length === 0}>
							Thêm quyết định
						</Button>
					</Form>
				</Card>
			</Col>

			<Col xs={24} lg={14}>
				<Card title='Danh sách quyết định'>
					<Table rowKey='id' columns={columns} dataSource={danhSachQuyetDinh} pagination={false} />
				</Card>
			</Col>
		</Row>
	);
};

export default QuyetDinhTab;
