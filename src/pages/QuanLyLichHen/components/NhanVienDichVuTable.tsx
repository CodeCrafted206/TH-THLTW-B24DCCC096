import React from 'react';
import { Table, Button, Space, Tabs, Popconfirm, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useDispatch, useSelector } from 'umi';
import { NhanVien, DichVu } from '../types';
import { deleteNhanVien, deleteDichVu } from '../../../services/QuanLyLichHen';

const { TabPane } = Tabs;

interface Props {
  onEdit: (data: NhanVien | DichVu | null, type: 'nv' | 'dv') => void;
}

const NhanVienDichVuTable: React.FC<Props> = ({ onEdit }) => {
  const dispatch = useDispatch();
  const { nhanVien, dichVu } = useSelector((state: any) => state.QuanLyLichHen);
  const safeNhanVien = Array.isArray(nhanVien) ? nhanVien : [];
  const safeDichVu = Array.isArray(dichVu) ? dichVu : [];

  const nvColumns: ColumnsType<NhanVien> = [
    { title: 'Tên', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: 'Chuyên môn', dataIndex: 'specialty' },
    { title: 'Max slot/ngày', dataIndex: 'maxSlotsPerDay', sorter: true },
    { 
      title: 'Lịch làm', 
      render: (_: unknown, nv: NhanVien) => (
        <span>
          {nv.workingHours.map((wh) =>
            `${['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][wh.day]} ${wh.from}-${wh.to}`,
          ).join(', ')}
        </span>
      ),
    },
    {
      title: 'Thao tác',
      render: (_: unknown, nv: NhanVien) => (
        <Space>
          <Button size="small" onClick={() => onEdit(nv, 'nv')}>Sửa</Button>
          <Popconfirm
            title="Xóa NV?"
            onConfirm={async () => {
            await deleteNhanVien(nv.id);
              dispatch({ type: 'QuanLyLichHen/loadData' });
            message.success('Xóa OK');
            }}
          >
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const dvColumns: ColumnsType<DichVu> = [
    { title: 'Tên DV', dataIndex: 'name', sorter: true },
    { 
      title: 'Giá', 
      dataIndex: 'price', 
      render: (price: number) => price.toLocaleString('vi-VN') + 'đ',
      sorter: true,
    },
    { title: 'Thời gian (phút)', dataIndex: 'durationMin', sorter: true },
    {
      title: 'Thao tác',
      render: (_: unknown, dv: DichVu) => (
        <Space>
          <Button size="small" onClick={() => onEdit(dv, 'dv')}>Sửa</Button>
          <Popconfirm
            title="Xóa DV?"
            onConfirm={async () => {
            await deleteDichVu(dv.id);
              dispatch({ type: 'QuanLyLichHen/loadData' });
            message.success('Xóa OK');
            }}
          >
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Tabs defaultActiveKey="nv">
      <TabPane tab="Nhân viên" key="nv">
        <div style={{ marginBottom: 16 }}>
          <Button type="primary" onClick={() => onEdit(null, 'nv')}>Thêm nhân viên</Button>
        </div>
        <Table 
          columns={nvColumns} 
          dataSource={safeNhanVien}
          rowKey="id" 
          pagination={{ pageSize: 8 }}
          scroll={{ x: 'max-content' }}
        />
      </TabPane>
      <TabPane tab="Dịch vụ" key="dv">
        <div style={{ marginBottom: 16 }}>
          <Button type="primary" onClick={() => onEdit(null, 'dv')}>Thêm dịch vụ</Button>
        </div>
        <Table 
          columns={dvColumns} 
          dataSource={safeDichVu}
          rowKey="id" 
          pagination={{ pageSize: 8 }}
          scroll={{ x: 'max-content' }}
        />
      </TabPane>
    </Tabs>
  );
};

export default NhanVienDichVuTable;
