import api from './api'

export const getSubjects = async () => {
  const { data } = await api.get('/questions/subjects')
  return data
}

export const getQuestions = async (params) => {
  const query = new URLSearchParams(params).toString()
  const { data } = await api.get(`/questions/list?${query}`)
  return data
}

export const getQuestion = async (id) => {
  const { data } = await api.get(`/questions/q/${id}`)
  return data
}

