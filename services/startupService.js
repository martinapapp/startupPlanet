const API_URL = process.env.API_URL || 'http://localhost:8000/mock/startups'

export const fetchStartups = async () => {
  try {
    console.log(`Fetching startups from ${API_URL}`)
    const response = await fetch(API_URL)

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    throw new Error(`Failed to fetch startup data: ${error.message}`)
  }
}