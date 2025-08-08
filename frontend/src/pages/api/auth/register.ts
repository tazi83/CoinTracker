import { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/auth/register`,
      req.body,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )

    res.status(201).json(response.data)
  } catch (error: any) {
    console.error('Registration error:', error.response?.data || error.message)
    
    if (error.response) {
      res.status(error.response.status).json(error.response.data)
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}