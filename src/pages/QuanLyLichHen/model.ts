import { AppData } from './types';
import { getNhanVienList, getDichVuList, getLichHenList, getDanhGiaList, createLichHen, updateLichHenStatus, createDanhGia, updateDanhGiaReply } from '../../services/QuanLyLichHen';

const initialState: AppData = {
  nhanVien: [],
  dichVu: [],
  lichHen: [],
  danhGia: [],
};

export default {
  namespace: 'QuanLyLichHen',
  state: initialState,
  effects: {
    *loadData(_: any, { call, put }: any): Generator<any, void, any> {
      const nhanVien = yield call(getNhanVienList);
      const dichVu = yield call(getDichVuList);
      const lichHen = yield call(getLichHenList);
      const danhGia = yield call(getDanhGiaList);
      yield put({
        type: 'save',
        payload: { nhanVien, dichVu, lichHen, danhGia },
      });
    },

    *reloadNhanVien(_: any, { call, put }: any): Generator<any, void, any> {
      const nhanVien = yield call(getNhanVienList);
      yield put({
        type: 'save',
        payload: { nhanVien },
      });
    },

    *reloadDichVu(_: any, { call, put }: any): Generator<any, void, any> {
      const dichVu = yield call(getDichVuList);
      yield put({
        type: 'save',
        payload: { dichVu },
      });
    },

    *reloadLichHen(_: any, { call, put }: any): Generator<any, void, any> {
      const lichHen = yield call(getLichHenList);
      yield put({
        type: 'save',
        payload: { lichHen },
      });
    },

    *reloadDanhGia(_: any, { call, put }: any): Generator<any, void, any> {
      const danhGia = yield call(getDanhGiaList);
      yield put({
        type: 'save',
        payload: { danhGia },
      });
    },

    *createLichHen({ payload }: any, { call, put }: any): Generator<any, void, any> {
      yield call(createLichHen, payload);
      yield put({ type: 'reloadLichHen' });
    },

    *updateLichHenStatus({ payload }: any, { call, put }: any): Generator<any, void, any> {
      yield call(updateLichHenStatus, payload.id, payload.status);
      yield put({ type: 'reloadLichHen' });
    },

    *createDanhGia({ payload }: any, { call, put }: any): Generator<any, void, any> {
      yield call(createDanhGia, payload);
      yield put({ type: 'reloadDanhGia' });
    },

    *updateDanhGiaReply({ payload }: any, { call, put }: any): Generator<any, void, any> {
      yield call(updateDanhGiaReply, payload.id, payload.reply);
      yield put({ type: 'reloadDanhGia' });
    },

  },
  reducers: {
    save(state: AppData, { payload }: any) {
      return { ...state, ...payload };
    },
    saveNhanVien(state: AppData, { payload }: any) {
      return { ...state, nhanVien: payload };
    },
    saveDichVu(state: AppData, { payload }: any) {
      return { ...state, dichVu: payload };
    },
    saveLichHen(state: AppData, { payload }: any) {
      return { ...state, lichHen: payload };
    },
    saveDanhGia(state: AppData, { payload }: any) {
      return { ...state, danhGia: payload };
    },
  },
};


