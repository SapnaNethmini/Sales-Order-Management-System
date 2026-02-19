import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ordersApi } from '../../services/api';

export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => ordersApi.getAll());
export const fetchOrderById = createAsyncThunk('orders/fetchById', async (id) => ordersApi.getById(id));
export const createOrder = createAsyncThunk('orders/create', async (data) => ordersApi.create(data));
export const updateOrder = createAsyncThunk('orders/update', async ({ id, data }) => ordersApi.update(id, data));
export const deleteOrder = createAsyncThunk('orders/delete', async (id) => { await ordersApi.delete(id); return id; });

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { list: [], current: null, loading: false, error: null },
  reducers: {
    clearCurrent: (state) => { state.current = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchOrders.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchOrders.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(fetchOrderById.fulfilled, (s, a) => { s.current = a.payload; })
      .addCase(createOrder.fulfilled, (s, a) => { s.list = [a.payload, ...s.list]; })
      .addCase(updateOrder.fulfilled, (s, a) => {
        const idx = s.list.findIndex(o => o.id === a.payload.id);
        if (idx >= 0) s.list[idx] = a.payload;
        s.current = a.payload;
      })
      .addCase(deleteOrder.fulfilled, (s, a) => {
        s.list = s.list.filter(o => o.id !== a.payload);
      });
  },
});

export const { clearCurrent } = ordersSlice.actions;
export default ordersSlice.reducer;
