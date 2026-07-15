const fs = require('fs');


const content = "HTML, CSS, Javascript, Typescript, MongoDB, Express.js, React.js, Node.js";


fs.writeFile('src.txt', content, (err) => {
  if (err) {
    console.error("Error writing to file:", err);
  } else {
    console.log("File 'src.txt' created successfully with content.");
  }
});