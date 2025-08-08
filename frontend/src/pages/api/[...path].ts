import { NextApiRequest, NextApiResponse } from 'next'
import axios, { AxiosError } from 'axios'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { path } = req.query
  const url = `${BACKEND_URL}/api/${Array.isArray(path) ? path.join('/') : path}`

  try {
    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      headers: {
        ...req.headers,
        host: undefined,
        'Content-Type': 'application/json',
      },
      params: req.query,
    })

    res.status(response.status).json(response.data)
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError
      console.error('Proxy error:', axiosError.response?.data || axiosError.message)
      
      if (axiosError.response) {
        res.status(axiosError.response.status).json(axiosError.response.data)
      } else {
        res.status(500).json({ message: 'Internal server error' })
      }
    } else {
      console.error('Unknown error:', error)
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}