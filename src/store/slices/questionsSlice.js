import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  subjects: [],
  currentSubject: null,
  items: [],
  page: 1,
  pageSize: 5,
  total: 0,
  marked: {},
  examMode: false,
}

const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    setSubjects: (state, { payload }) => { state.subjects = payload },
    setList: (state, { payload }) => {
      const { items, total, page, pageSize, subject } = payload
      state.items = items
      state.total = total
      state.page = page
      state.pageSize = pageSize
      state.currentSubject = subject ?? state.currentSubject
    },
    markForReview: (state, { payload }) => {
      state.marked[payload] = true
    },
    unmarkForReview: (state, { payload }) => {
      delete state.marked[payload]
    },
    setExamMode: (state, { payload }) => { state.examMode = payload }
  }
})

export const { setSubjects, setList, markForReview, unmarkForReview, setExamMode } = questionsSlice.actions
export default questionsSlice.reducer

