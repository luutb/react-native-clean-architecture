import { createAsyncThunk } from '@reduxjs/toolkit';

export const checkToken = createAsyncThunk('auth/checkToken', async () => {
  return  null
});

export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }: { username: string; password: string }) => {
    return null;
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  await null
});
