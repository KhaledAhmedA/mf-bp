import dotenv from 'dotenv'
import { app } from './app.js'
import { initDatabase } from './db/init.js'


dotenv.config()



try {
    
    await initDatabase();

    const PORT = process.env.PORT;
    app.listen(PORT)
    console.log(`listening on port ${PORT}`)

} catch (err) {
      console.error('error connecting to database:', err)
}