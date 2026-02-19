import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { itemsApi } from '../../services/api';

export const fetchItems = createAsyncThunk('items/fetchAll', async () => itemsApi.getAll());

const itemsSlice = createSlice({
  name: 'items',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (s) => { s.loading = true; })
      .addCase(fetchItems.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchItems.rejected, (s) => { s.loading = false; });
  },
});

export default itemsSlice.reducer;
