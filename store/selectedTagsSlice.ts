import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SelectedTagsState {
  selectedTags: string[];
}

const initialState: SelectedTagsState = {
  selectedTags: [],
};

const selectedTagsSlice = createSlice({
  name: 'selectedTags',
  initialState,
  reducers: {
    toggleSelectedTag: (state, action: PayloadAction<string>) => {
      const index = state.selectedTags.indexOf(action.payload);
      if (index === -1) {
        state.selectedTags.push(action.payload);
      } else {
        state.selectedTags.splice(index, 1);
      }
    },
    clearSelectedTags: (state) => {
      state.selectedTags = [];
    },
  },
});

export const { toggleSelectedTag, clearSelectedTags } = selectedTagsSlice.actions;
export default selectedTagsSlice.reducer;
