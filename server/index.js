import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

const app = express()
app.use(cors())
app.use(express.json())

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    organization: { type: String, required: true, trim: true, maxlength: 160 },
    facilityType: { type: String, required: true },
    positionRequired: { type: String, required: true },
    staffCount: { type: Number, required: true, min: 1, max: 500 },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, maxlength: 1500, default: '' },
    contactIntent: { type: String, enum: ['staffing', 'consultation'], default: 'staffing' },
  },
  { timestamps: true },
)

const Lead = mongoose.model('Lead', leadSchema)

app.post('/api/leads', async (req, res) => {
  try {
    const { name, organization, facilityType, positionRequired, staffCount, email, phone, message } = req.body
    if (!name || !organization || !facilityType || !positionRequired || !email || !phone) {
      return res.status(400).json({ error: 'Missing required fields.' })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email.' })
    }
    const lead = await Lead.create({
      name,
      organization,
      facilityType,
      positionRequired,
      staffCount: Number(staffCount) || 1,
      email,
      phone,
      message,
    })
    res.status(201).json({ ok: true, id: lead.id })
  } catch (err) {
    console.error('Lead submission failed:', err.message)
    res.status(500).json({ error: 'Could not save the request.' })
  }
})

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mediline'

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.warn('MongoDB unavailable, leads will not persist:', err.message))

app.listen(PORT, () => console.log(`Mediline API listening on http://localhost:${PORT}`))