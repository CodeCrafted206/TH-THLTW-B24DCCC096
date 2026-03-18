import React from 'react';
import { Table, Button, Space, Tag, Select, Popconfirm, message, Rate } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useDispatch, useSelector } from 'umi';
import { LichHen, DanhGia, LichHenStatus } from '../types';
import { updateLichHenStatus, deleteLichHen } from '../../../services/QuanLyLichHen';

const { Option } = Select;

const statusColors: Record<LichHenStatus, string> = {
  pending: 'default',
  confirmed: 'blue',
  completed: 'green',
  cancelled: 'red',
};

interface Props {
  onEdit: (lh: LichHen) => void;
  onDanhGia: (data: LichHen | DanhGia) => void;
}

const LichHenTable: React.FC<Props> = ({ onEdit, onDanhGia }) => {
  const dispatch = useDispatch();
  const { lichHen, danhGia, dichVu, nhanVien } = useSelector((state: any) => state.QuanLyLichHen);

  const safeLichHen = Array.isArray(lichHen) ? lichHen : [];
  const safeDanhGia = Array.isArray(danhGia) ? danhGia : [];
  const safeDichVu = Array.isArray(dichVu) ? dichVu : [];
  const safeNhanVien = Array.isArray(nhanVien) ? nhanVien : [];

  const dvMap = new Map(safeDichVu.map((dv: any) => [dv.id, dv]));
  const nvMap = new Map(safeNhanVien.map((nv: any) => [nv.id, nv]));

  const columns: ColumnsType<LichHen> = [
    { title: 'KH', dataIndex: 'customerName', sorter: true },
    { title: 'SĐT', dataIndex: 'phone' },
    {
      title: 'NV',
      render: (_: unknown, lh: LichHen) => nvMap.get(lh.nhanVienId)?.name || 'N/A',
    },
    {
      title: 'DV',
      render: (_: unknown, lh: LichHen) => dvMap.get(lh.dichVuId)?.name || 'N/A',
    },
    { title: 'Ngày giờ', render: (_: unknown, lh: LichHen) => `${lh.date} ${lh.timeStart}` },
    {
      title: 'Trạng thái',
      render: (_: unknown, lh: LichHen) => <Tag color={statusColors[lh.status]}>{lh.status.toUpperCase()}</Tag>,
    },
    {
      title: 'Đánh giá',
      render: (_: unknown, lh: LichHen) => {
        const dg = safeDanhGia.find((d: DanhGia) => d.lichHenId === lh.id);

        if (dg) {
          return (
            <Space>
              <Rate disabled value={dg.stars} />
              <Button size="small" onClick={() => onDanhGia(dg)}>
                {dg.nhanVienReply ? 'Xem phản hồi' : 'Phản hồi'}
              </Button>
            </Space>
          );
        }

        if (lh.status !== 'completed') {
          return <Tag color="default">Chưa thể đánh giá</Tag>;
        }

        return <Button onClick={() => onDanhGia(lh)}>Đánh giá</Button>;
      },
    },
    {
      title: 'Thao tác',
      render: (_: unknown, lh: LichHen) => (
        <Space>
          <Select
            value={lh.status}
            style={{ width: 110 }}
            onChange={async (status) => {
              await updateLichHenStatus(lh.id, status as LichHenStatus);
              dispatch({ type: 'QuanLyLichHen/loadData' });
              message.success('Cập nhật thành công');
            }}
          >
            <Option value="pending">Pending</Option>
            <Option value="confirmed">Confirmed</Option>
            <Option value="completed">Completed</Option>
            <Option value="cancelled">Cancelled</Option>
          </Select>
          <Popconfirm
            title="Xóa lịch hẹn?"
            onConfirm={async () => {
              await deleteLichHen(lh.id);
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
    <Table
      columns={columns}
      dataSource={safeLichHen}
      rowKey="id"
      pagination={{ pageSize: 10 }}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default LichHenTable;
