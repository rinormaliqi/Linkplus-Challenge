import { createSlice } from '@reduxjs/toolkit';
const loadUsersFromLocalStorage = () => {
  try {
    const localUsers = localStorage.getItem('localUsers');
    return localUsers ? JSON.parse(localUsers) : [];
  } catch (error) {
    console.error('Error loading users from localStorage:', error);
    return [];
  }
};

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    localUsers: loadUsersFromLocalStorage(),
    loading: false,
    error: null,
  },
  reducers: {
    setUsers: (state, action) => {
      const apiUsers = action.payload;
      state.list = [...state.localUsers, ...apiUsers];
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    addUser: (state, action) => {
      const newUser = {
        ...action.payload,
        isLocal: true,
        id: `local-${Date.now()}`
      };
      
      state.localUsers.unshift(newUser);
            state.list = [...state.localUsers, ...state.list.filter(user => !user.isLocal)];
            localStorage.setItem('localUsers', JSON.stringify(state.localUsers));
    },
    updateUser: (state, action) => {
      const index = state.list.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
                if (action.payload.isLocal) {
          const localIndex = state.localUsers.findIndex(user => user.id === action.payload.id);
          if (localIndex !== -1) {
            state.localUsers[localIndex] = action.payload;
            localStorage.setItem('localUsers', JSON.stringify(state.localUsers));
          }
        }
      }
    },
    deleteUser: (state, action) => {
      const userId = action.payload;
            if (userId.startsWith('local-')) {
        state.localUsers = state.localUsers.filter(user => user.id !== userId);
        localStorage.setItem('localUsers', JSON.stringify(state.localUsers));
      }
            state.list = state.list.filter(user => user.id !== userId);
    },
  },
});

export const { setUsers, setLoading, setError, addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;