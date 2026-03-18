import React, { useEffect, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Tabs, Card, Statistic, Row, Col, Button, message } from 'antd';
import { useDispatch, useSelector } from 'umi';
import { BarChartOutlined, PieChartOutlined } from '@ant-design/icons';
import NhanVienDichVuTable from './components/NhanVienDichVuTable';
import LichHenTable from './components/LichHenTable';
import DatLichModal from './components/DatLichModal';
import { NhanVien, DichVu, LichHen, DanhGia } from './types';
import { getRevenueByNhanVien } from '../../services/QuanLyLichHen';
import moment from 'moment';

const { TabPane } = Tabs;

const QuanLyLichHen: React.FC = () => {
  const dispatch = useDispatch();
  const { nhanVien, dichVu, lichHen, danhGia } = useSelector((state: any) => state.QuanLyLichHen);
  const safeLichHen = Array.isArray(lichHen) ? lichHen : [];

  const [modalVisible, setModalVisible] = useState(false);

  const [modalType, setModalType] = useState<'nv' | 'dv' | 'lh' | 'dg'>('nv');
  const [modalData, setModalData] = useState<(NhanVien | DichVu | LichHen | DanhGia) | null>(null);

  useEffect(() => {
    dispatch({ type: 'QuanLyLichHen/loadData' });
  }, []);

  const openModal = (type: typeof modalType, data?: NhanVien | DichVu | LichHen | DanhGia | null) => {
    setModalType(type);
    setModalData(data || null);
    setModalVisible(true);
  };

  const handleModalOk = () => {
    setModalVisible(false);
    setModalData(null);
    dispatch({ type: 'QuanLyLichHen/loadData' });
  };

  const totalLichHen = safeLichHen.length;
  const completedCount = safeLichHen.filter((l: LichHen) => l.status === 'completed').length;
  const completedPercent = totalLichHen > 0 ? Math.round((completedCount / totalLichHen) * 100) : 0;


  const revenue = safeLichHen
    .filter((l: LichHen) => l.status === 'completed')
    .reduce((sum: number, l: LichHen) => {
      const dv = dichVu.find((d: DichVu) => d.id === l.dichVuId);
      return sum + (dv ? dv.price : 0);
    }, 0);

  const safeDanhGia = Array.isArray(danhGia) ? danhGia : [];
  const avgRating = safeDanhGia.reduce((sum: number, dg: DanhGia) => sum + dg.stars, 0) / (safeDanhGia.length || 1);




return (
    <PageContainer title="Quản lý Lịch hẹn">
      <Tabs defaultActiveKey="nv">
        <TabPane tab="Nhân viên & Dịch vụ" key="nv">
          <NhanVienDichVuTable onEdit={(data, type) => openModal(type, data)} />
        </TabPane>
        <TabPane tab="Lịch hẹn" key="lh">
          <div style={{ marginBottom: 16 }}>
            <Button type="primary" onClick={() => openModal('lh')}>Đặt lịch mới</Button>
          </div>
          <LichHenTable onEdit={(lh) => openModal('lh', lh)} onDanhGia={(lh) => openModal('dg', lh)} />
        </TabPane>
        <TabPane tab="Đánh giá" key="dg">
          <LichHenTable onEdit={() => {}} onDanhGia={(lh) => openModal('dg', lh)} />
        </TabPane>
        <TabPane tab="Thống kê" key="stats">
          <Row gutter={16}>
            <Col span={6}>
              <Card>
                <Statistic title="Tổng lịch hẹn" value={totalLichHen} />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="Hoàn thành" value={completedPercent} prefix="%" valueStyle={{ color: '#52c41a' }} />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="Doanh thu" value={revenue} prefix="₫" />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="Đánh giá TB" value={avgRating.toFixed(1)} suffix="/5" />
              </Card>
            </Col>
          </Row>
        </TabPane>
      </Tabs>

      <DatLichModal 
        visible={modalVisible}
        data={modalData}
        type={modalType}
        onCancel={() => {
          setModalVisible(false);
          setModalData(null);
        }}
        onOk={handleModalOk}
      />
    </PageContainer>
  );
};

export default QuanLyLichHen;

