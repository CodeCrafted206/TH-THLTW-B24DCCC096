import React from 'react';
import { Modal, Form, Input, InputNumber, Select, Button, message, Space } from 'antd';
import type { Product } from '../types';

interface Props {
  visible: boolean;
  product?: Product | null;
  onCancel: () => void;
  onOk: (values: Omit<Product, 'id'>) => void;
}

const ProductFormModal: React.FC<Props> = ({ visible, product, onCancel, onOk }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (product) {
      form.setFieldsValue(product);
    } else {
      form.resetFields();
    }
  }, [product, form]);

  const categories = ['Laptop', 'Điện thoại', 'Máy tính bảng', 'Phụ kiện'];

  return (
    <Modal 
      title={product ? 'Sửa sản phẩm' : 'Thêm sản phẩm'} 
      visible={visible} 
      onCancel={onCancel}
      footer={null}
      destroyOnClose
    >
      <Form 
        form={form}
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        onFinish={onOk}
        autoComplete="off"
      >
        <Form.Item 
          label="Tên sản phẩm" 
          name="name" 
          rules={[{ required: true, message: 'Bắt buộc!' }]}
        >
          <Input placeholder="Nhập tên" />
        </Form.Item>
        <Form.Item 
          label="Danh mục" 
          name="category" 
          rules={[{ required: true, message: 'Chọn danh mục!' }]}
        >
          <Select placeholder="Chọn">
            {categories.map(cat => (
              <Select.Option key={cat} value={cat}>{cat}</Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item 
          label="Giá" 
          name="price" 
          rules={[{ required: true, type: 'number', min: 0, message: 'Giá >= 0!' }]}
        >
          <InputNumber 
            style={{ width: '100%' }} 
            placeholder="0" 
            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={value => value!.replace(/\$\s?|(,*)/g, '') as any}
            min={0}
            step={10000}
          />
        </Form.Item>
        <Form.Item 
          label="Số lượng" 
          name="quantity" 
          rules={[{ required: true, type: 'number', min: 0, message: 'Số lượng >= 0!' }]}
        >
          <InputNumber style={{ width: '100%' }} placeholder="0" min={0} />
        </Form.Item>
        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <Space>
            <Button onClick={onCancel}>Hủy</Button>
            <Button type="primary" htmlType="submit">Lưu</Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductFormModal;
