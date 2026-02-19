import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { clientsApi } from '../../services/api';

export const fetchClients = createAsyncThunk('clients/fetchAll', async () => clientsApi.getAll());

const clientsSlice = createSlice({
  name: 'clients',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (s) => { s.loading = true; })
      .addCase(fetchClients.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchClients.rejected, (s) => { s.loading = false; });
  },
});

export default clientsSlice.reducer;
