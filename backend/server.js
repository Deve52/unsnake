import app from './src/app.js';
import db from "./src/db/db.js";

db();

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});