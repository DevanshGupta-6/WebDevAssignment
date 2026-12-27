const fs = require('fs')
const path = require('path')

fs.readdir('testFolder',{withFileTypes: true} ,(e, files) =>{
    if(e) console.log(e);
    files.forEach(file => {
        const filePath = path.join('testFolder', file.name)
        console.log(path.extname(filePath))
        // const newPath = path.join(`testFolder\\{ path.extname(filePath).substring(1) }`, filePath)
        fs.mkdirSync(path.join('testFolder', path.extname(filePath).substring(1)))
        const newPath = path.join('testFolder', path.extname(filePath).substring(1), file.name)

        fs.rename(filePath, newPath, (err) => {
            if (err) throw err;
        });
    })
})

// function getFilesRecursive(dir, callback) {
//   let results = [];
  
//   fs.readdir(dir, { withFileTypes: true }, (err, files) => {
//     if (err) return callback(err);
    
//     files.forEach(file => {
//       const filePath = path.join(dir, file.name);

//       if (file.isDirectory()) {

//         // Recursively walk into subdirectories

//         getFilesRecursive(filePath, (err, subResults) => {
//           if (err) return callback(err);
//           results = results.concat(subResults);
//           // Check if all promises are done (simplified logic for example)
//           // In production, use Promise.all or async/await
//         });

//       } else {
//         results.push(filePath);
//       }
//     });
//     callback(null, results);
//   });
// }
// getFilesRecursive('testFolder', (e, results)=>{
//     console.log(e, results)
// })


