// its use to stsrt the server

const app = require('./src/app')  // app.js ko import kr rhe hai




app.listen(3000, () => {  // server ko start kr rhe hai port no. 3000 pe
    console.log('Server is running on port 3000')  // server start hone ke baad ye message show hoga
})