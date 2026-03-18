import React from 'react';
import { Modal, Descriptions, Table, Tag, Typography } from 'antd';
import type { Order } from '../types';

interface Props {
  visible: boolean;
  order: Order | null;
  onCancel: () => void;
}

const { Title } = Typography;

const OrderDetailModal: React.FC<Props> = ({ visible, order, onCancel }) => {
  if (!order) return null;

  const columns = [
    { title: 'Tên SP', dataIndex: 'productName', key: 'productName' },
    { title: 'Số lượng', dataIndex: 'quantity', key: 'quantity' },
    { title: 'Đơn giá', render: (record: any) => formatVND(record.price), key: 'price' },
    { title: 'Thành tiền', render: (record: any) => formatVND(record.price * record.quantity), key: 'subtotal' },
  ];

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      'Chờ xử lý': 'default' as const,
      'Đang giao': 'blue' as const,
      'Hoàn thành': 'green' as const,
      'Đã hủy': 'red' as const,
    };
    return colors[status];
  };

  return (
    <Modal 
      title={`Đơn hàng #${order.id}`} 
      visible={visible} 
      width={800}
      onCancel={onCancel}
      footer={null}
    >
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="Khách hàng">{order.customerName}</Descriptions.Item>
        <Descriptions.Item label="SĐT">{order.phone}</Descriptions.Item>
        <Descriptions.Item label="Địa chỉ">{order.address}</Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">{order.createdAt}</Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          <Tag color={getStatusColor(order.status)}>{order.status}</Tag>
        </Descriptions.Item>
      </Descriptions>

      <Title level={4} style={{ marginTop: 24, marginBottom: 16 }}>Danh sách sản phẩm</Title>
      <Table 
        dataSource={order.products} 
        columns={columns} 
        rowKey="productId" 
        pagination={false}
        size="small"
      />

      <div style={{ textAlign: 'right', fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>
        Tổng tiền: {formatVND(order.totalAmount)}
      </div>
    </Modal>
  );
};

const formatVND = (value: number) => new Intl.NumberFormat('vi-VN', { 
  style: 'currency', 
  currency: 'VND' 
}).format(value);

export default OrderDetailModal as any;
