import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber, Button, message, Space, Row, Col, Typography } from 'antd';
import type { Product } from '../types';

interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
}

interface Props {
  visible: boolean;
  products: Product[];
  onCancel: () => void;
  onOk: (values: { customerName: string; phone: string; address: string; orderItems: OrderItem[] }) => void;
}

const { Title } = Typography;
const { Option } = Select;

const CreateOrderModal: React.FC<Props> = ({ visible, products, onCancel, onOk }) => {
  const [form] = Form.useForm();
  const [selectedProducts, setSelectedProducts] = useState<{ [key: number]: number }>({});
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      setSelectedProducts({});
    }
  }, [visible]);

  const productOptions = products.map(p => (
    <Option key={p.id} value={p.id}>
      {p.name} - {p.price.toLocaleString()}đ (Tồn: {p.quantity})
    </Option>
  ));

  const handleProductChange = (productIds: number[]) => {
    const newSelected: { [key: number]: number } = {};
    productIds.forEach(id => {
      newSelected[id] = 1; 
    });
    setSelectedProducts(newSelected);
  };

  const handleQtyChange = (productId: number, qty: number | null) => {
    setSelectedProducts(prev => ({ ...prev, [productId]: qty || 0 }));
  };

  const calcTotal = () => {
    let total = 0;
    Object.entries(selectedProducts).forEach(([idStr, qty]) => {
      const prod = products.find(p => p.id === parseInt(idStr));
      if (prod && qty > 0) {
        total += prod.price * qty;
      }
    });
    setTotalAmount(total);
    return total;
  };

  useEffect(() => {
    calcTotal();
  }, [selectedProducts, products]);

  const handleOk = () => {
    form.validateFields().then(values => {
      const orderItems: OrderItem[] = Object.entries(selectedProducts)
        .filter(([, qty]) => qty > 0)
        .map(([idStr, qty]) => {
          const prod = products.find(p => p.id === parseInt(idStr));
          return {
            productId: parseInt(idStr),
            quantity: qty,
            price: prod?.price || 0,
          };
        });

      for (let item of orderItems) {
        const prod = products.find(p => p.id === item.productId);
        if (item.quantity > (prod?.quantity || 0)) {
          message.error(`Số lượng ${prod?.name} vượt kho!`);
          return;
        }
      }

      onOk({ ...values, orderItems });
    }).catch(() => {});
  };

  return (
      <Modal 
      title="Tạo đơn hàng mới" 
      visible={visible} 
      width={800}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Tạo đơn"
      cancelText="Hủy"
    >
      <Form form={form} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
        <Form.Item label="Tên khách" name="customerName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="SĐT" name="phone" rules={[
          { required: true },
          { pattern: /^0\d{9,10}$/, message: 'SĐT 10-11 số bắt đầu 0' }
        ]}>
          <Input />
        </Form.Item>
        <Form.Item label="Địa chỉ" name="address" rules={[{ required: true }]}>
          <Input.TextArea />
        </Form.Item>

        <Form.Item label="Sản phẩm">
          <Select 
            mode="multiple" 
            style={{ width: '100%' }} 
            placeholder="Chọn sản phẩm"
            onChange={handleProductChange}
            filterOption={false}
            maxTagCount="responsive"
          >
            {productOptions}
          </Select>
        </Form.Item>

        {Object.entries(selectedProducts).map(([idStr, qty]) => {
          const id = parseInt(idStr);
          const prod = products.find(p => p.id === id);
          if (!prod) return null;
          return (
            <Row key={id} gutter={16} style={{ marginBottom: 8 }}>
              <Col span={12}>
                <strong>{prod.name}</strong> (Tồn: {prod.quantity})
              </Col>
              <Col span={8}>
                <InputNumber 
                  value={qty} 
                  min={1} 
                  max={prod.quantity}
                  onChange={(v) => handleQtyChange(id, v as number)}
                  style={{ width: '100%' }}
                />
              </Col>
              <Col span={4}>x {formatVND(prod.price)}</Col>
            </Row>
          );
        })}

        <div style={{ textAlign: 'right', fontSize: 18, fontWeight: 'bold', marginTop: 16 }}>
          Tổng tiền: {formatVND(totalAmount)}
        </div>
      </Form>
    </Modal>
  );
};

const formatVND = (value: number) => new Intl.NumberFormat('vi-VN', { 
  style: 'currency', 
  currency: 'VND' 
}).format(value);

export default CreateOrderModal as any;
