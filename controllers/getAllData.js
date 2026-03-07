import { fetchStartups } from '../services/startupService.js'

export const getAllData = async (req, res) => {
  let startups

  try {
    startups = await fetchStartups()
  } catch (error) {
    return res.status(503).json({ message: 'Startup data is currently unavailable. Please try again later.' })
  }

  let filteredData = startups

  const { industry, country, continent, is_seeking_funding, has_mvp } = req.query

  if (industry) {
    filteredData = filteredData.filter(startup =>
      startup.industry.toLowerCase() === industry.toLowerCase()
    )
  }

  if (country) {
    filteredData = filteredData.filter(startup =>
      startup.country.toLowerCase() === country.toLowerCase()
    )
  }

  if (continent) {
    filteredData = filteredData.filter(startup =>
      startup.continent.toLowerCase() === continent.toLowerCase()
    )
  }

  if (is_seeking_funding !== undefined) {
    const val = is_seeking_funding.toLowerCase()
    if (val !== 'true' && val !== 'false') {
      return res.status(400).json({ message: "is_seeking_funding must be 'true' or 'false'" })
    }
    filteredData = filteredData.filter(s => s.is_seeking_funding === (val === 'true'))
  }

  if (has_mvp !== undefined) {
    const val = has_mvp.toLowerCase()
    if (val !== 'true' && val !== 'false') {
      return res.status(400).json({ message: "has_mvp must be 'true' or 'false'" })
    }
    filteredData = filteredData.filter(s => s.has_mvp === (val === 'true'))
  }
  

  if (filteredData.length === 0) {
    return res.status(404).json({ message: "No startup found matching the criteria." })
  }

  res.json(filteredData)

}