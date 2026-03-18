import React, { useEffect, useState } from 'react';
import { Rate } from 'antd';
import { Modal, Form, Input, InputNumber, Select, Button, message, Space, TimePicker, DatePicker } from 'antd';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'umi';
import { NhanVien, DichVu, LichHen, DanhGia } from '../types';
import {
  createNhanVien,
  updateNhanVien,
  createDichVu,
  updateDichVu,
  createLichHen,
  updateLichHenStatus,
  createDanhGia,
  updateDanhGiaReply,
  checkConflict,
} from '../../../services/QuanLyLichHen';

const { Option } = Select;
const { TextArea } = Input;

interface Props {
  visible: boolean;
  data?: (NhanVien | DichVu | LichHen | DanhGia) | null;
  type: 'nv' | 'dv' | 'lh' | 'dg';
  onCancel: () => void;
  onOk: () => void;
}

const DatLichModal: React.FC<Props> = ({ visible, data, type, onCancel, onOk }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { nhanVien = [], dichVu = [] } = useSelector((state: any) => state.QuanLyLichHen);
  const safeNhanVien = Array.isArray(nhanVien) ? nhanVien : [];
  const safeDichVu = Array.isArray(dichVu) ? dichVu : [];
  const [loading, setLoading] = useState(false);

  const isEditing = !!data?.id;
  const isDanhGiaRecord = type === 'dg' && !!data && 'lichHenId' in data;
  const danhGiaSource = isDanhGiaRecord ? (data as DanhGia) : null;
  const lichHenSource = type === 'dg' && !isDanhGiaRecord ? (data as LichHen | null) : null;

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
      if (type === 'lh' && 'date' in data && 'timeStart' in data) {
        form.setFieldsValue({
          date: dayjs(data.date),
          timeStart: dayjs(data.timeStart, 'HH:mm'),
        });
      }
    } else {
      form.resetFields();
    }
  }, [data, form, type]);

  const handleFinish = async (values: any) => {
    setLoading(true);
    try {
      if (type === 'nv') {
        if (isEditing) {
          await updateNhanVien((data as NhanVien).id, values);
        } else {
          await createNhanVien(values);
        }
        dispatch({ type: 'QuanLyLichHen/reloadNhanVien' });
      } else if (type === 'dv') {
        if (isEditing) {
          await updateDichVu((data as DichVu).id, values);
        } else {
          await createDichVu(values);
        }
        dispatch({ type: 'QuanLyLichHen/reloadDichVu' });
      } else if (type === 'lh') {
        if (isEditing) {
          await updateLichHenStatus((data as LichHen).id, values.status);
        } else {
          const dv = safeDichVu.find((d: DichVu) => d.id === values.dichVuId);
          if (dv) {
            const hasConflict = await checkConflict(
              values.nhanVienId,
              values.date?.format('YYYY-MM-DD'),
              values.timeStart?.format('HH:mm'),
              dv.durationMin,
            );
            if (hasConflict) {
              message.error('Trùng lịch!');
              setLoading(false);
              return;
            }
          }
          await createLichHen({
            ...values,
            date: values.date.format('YYYY-MM-DD'),
            timeStart: values.timeStart.format('HH:mm'),
          });
        }
        dispatch({ type: 'QuanLyLichHen/reloadLichHen' });
      } else if (type === 'dg') {
        if (isDanhGiaRecord && danhGiaSource) {
          await updateDanhGiaReply(danhGiaSource.id, values.nhanVienReply);
        } else {
          if (!lichHenSource?.id || lichHenSource.status !== 'completed') {
            message.error('Chỉ lịch hẹn hoàn thành mới được đánh giá!');
            setLoading(false);
            return;
          }
          await createDanhGia({
            lichHenId: lichHenSource.id,
            stars: values.stars,
            comment: values.comment,
          });
        }
        dispatch({ type: 'QuanLyLichHen/loadData' });
      }
      message.success('Thành công!');
      onOk();
    } catch (e) {
      message.error('Lỗi!');
    } finally {
      setLoading(false);
    }
  };

  const lhFields = (
    <>
      <Form.Item label="Tên khách hàng" name="customerName" rules={[{ required: true, message: 'Nhập tên khách hàng' }]}>
        <Input placeholder="Nguyễn Văn A" />
      </Form.Item>
      <Form.Item
        label="Số điện thoại"
        name="phone"
        rules={[
          { required: true, message: 'Nhập số điện thoại' },
          { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại 10-11 chữ số' },
        ]}
      >
        <Input placeholder="0123456789" />
      </Form.Item>
      <Form.Item label="Nhân viên" name="nhanVienId" rules={[{ required: true }]}>
        <Select>
          {safeNhanVien.map((nv: NhanVien) => (
            <Option key={nv.id} value={nv.id}>
              {nv.name}
            </Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item label="Dịch vụ" name="dichVuId" rules={[{ required: true }]}>
        <Select
          onChange={(dvId) => {
            const dv = safeDichVu.find((d: DichVu) => d.id === dvId);
            if (dv) form.setFieldsValue({ durationMin: dv.durationMin });
          }}
        >
          {safeDichVu.map((dv: DichVu) => (
            <Option key={dv.id} value={dv.id}>
              {dv.name} ({dv.durationMin}ph, {dv.price.toLocaleString()}đ)
            </Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item label="Thời lượng">
        <InputNumber disabled value={form.getFieldValue('durationMin')} addonAfter=" phút" />
      </Form.Item>
      <Form.Item label="Ngày" name="date" rules={[{ required: true }]}>
        <DatePicker format="YYYY-MM-DD" />
      </Form.Item>
      <Form.Item label="Giờ bắt đầu" name="timeStart" rules={[{ required: true }]}>
        <TimePicker format="HH:mm" />
      </Form.Item>
      <Form.Item name="status" initialValue="pending">
        <Select>
          <Option value="pending">Chờ duyệt</Option>
          <Option value="confirmed">Xác nhận</Option>
          <Option value="completed">Hoàn thành</Option>
          <Option value="cancelled">Hủy</Option>
        </Select>
      </Form.Item>
    </>
  );

  const title = {
    nv: isEditing ? 'Sửa nhân viên' : 'Thêm nhân viên',
    dv: isEditing ? 'Sửa dịch vụ' : 'Thêm dịch vụ',
    lh: isEditing ? 'Chi tiết lịch hẹn' : 'Đặt lịch hẹn',
    dg: isDanhGiaRecord ? 'Phản hồi đánh giá' : 'Đánh giá dịch vụ',
  }[type];

  return (
    <Modal title={title} visible={visible} onCancel={onCancel} footer={null} width={600} destroyOnClose>
      <Form form={form} onFinish={handleFinish} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
        {type === 'nv' && (
          <>
            <Form.Item label="Tên NV" name="name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Chuyên môn" name="specialty" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Max slot/ngày" name="maxSlotsPerDay" rules={[{ required: true, type: 'number', min: 1 }]}>
              <InputNumber min={1} />
            </Form.Item>
            <Form.Item label="Lịch làm việc" name="workingHours">
              <Input.TextArea placeholder='[{"day":0,"from":"08:00","to":"17:00"},{"day":1,"from":"08:00","to":"17:00"}]' />
            </Form.Item>
          </>
        )}
        {type === 'dv' && (
          <>
            <Form.Item label="Tên DV" name="name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Giá" name="price" rules={[{ required: true, type: 'number', min: 0 }]}>
              <InputNumber
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value!.replace(/\$\s?|(,*)/g, '') as any}
                min={0}
              />
            </Form.Item>
            <Form.Item label="Thời gian (phút)" name="durationMin" rules={[{ required: true, type: 'number', min: 15 }]}>
              <InputNumber min={15} />
            </Form.Item>
          </>
        )}
        {type === 'lh' && lhFields}
        {type === 'dg' && (
          <>
            <Form.Item label="Điểm sao" name="stars" rules={[{ required: true, min: 1, max: 5 }]}>
              <Rate disabled={isDanhGiaRecord} />
            </Form.Item>
            <Form.Item label="Nhận xét" name="comment" rules={[{ required: true }]}>
              <TextArea rows={3} disabled={isDanhGiaRecord} />
            </Form.Item>
            {isDanhGiaRecord && (
              <Form.Item label="Phản hồi NV" name="nhanVienReply">
                <TextArea rows={2} />
              </Form.Item>
            )}
          </>
        )}
        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <Space>
            <Button onClick={onCancel}>Hủy</Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              Lưu
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default DatLichModal;
