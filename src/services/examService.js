import api from './api'

export const startExam = async (subject, count = 10) => {
  const { data } = await api.post('/exam/start', { subject, count })
  return data
}

export const submitExam = async (answers) => {
  const { data } = await api.post('/exam/submit', { answers })
  return data
}

