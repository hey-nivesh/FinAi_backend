import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'


const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: '10mb'}))
app.use(express.urlencoded({extended: true, limit: '10mb'}))
app.use(express.static('public'))
app.use(cookieParser())

// routes import
import userRouter from './routes/user.routes.js'
import authRouter from './routes/auth.routes.js'
import transactionRouter from './routes/transaction.routes.js'
import budgetRouter from './routes/budget.routes.js'
import goalRouter from './routes/goal.routes.js'

//routes declaration
app.use('/api/v1/users', userRouter)
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/transactions', transactionRouter)
app.use('/api/v1/budgets', budgetRouter)
app.use('/api/v1/goals', goalRouter)

// http://localhost:5000/api/v1/users/register

export default app;