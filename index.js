const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./openapi.json");
const pool = require("./db") ;

const app = express();
const PORT = 3000;

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapi));

const describe = {
  name: "Task API",
  version: "1.0",
  endpoints: ["/tasks"],
};

const status = { status: "ok" };

app.use(express.json());

// -------------------------------
// testing postgres database ;
app.get("/test", async(req,res)=>{
  const tasks = await pool.query("SELECT * FROM tasks");

  res.json(tasks.rows) ;
});

// --------------------------------------------------
// STAGE - 0
// when visited homw page which is root the table and stater tasks are created 
app.get("/", async(req, res) => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks(
      id SERIAL PRIMARY KEY ,
      title TEXT ,
      done BOOLEAN
    );
  `); 
  const table = await pool.query("SELECT * FROM tasks") ;

  if(table.rowCount == 0 ){
    await pool.query(`
      INSERT INTO tasks(title,done) VALUES('do flyrank assignment',false); 
      INSERT INTO tasks(title,done) VALUES('do leetcode problems',false); 
      INSERT INTO tasks(title,done) VALUES('do codeforces problems',false); 
    `);
  }
  res.json(describe) ;
  //const task= await pool.query("SELECT * FROM tasks") ;
  // res.json({
  //   description : descirbe,
  //   tasks : task.rows 
  // });
  // res.status(200).end(JSON.stringify(data)) ;
});

app.get("/health", (req, res) => {
  res.json(status);
  //res.status(200).end(JSON.stringify(data)) ;
});

app.get("/tasks", async(req, res) => {
  const table = await pool.query("SELECT * FROM tasks") ;
  
  res.json(table.rows) ;
});

//------------------------------------------
// Stage - 1  -- fecthing data from database 

app.get("/tasks/:id",async (req, res) => {
  const id = req.params.id;

  const task = await pool.query(`
    SELECT * FROM tasks 
    WHERE id = $1 ;
  `,[id]);

  if (task.rowCount != 0) {
    res.json(task.rows);
  } else {
    res.status(404).json({ error: `Task ${id} not found` });
  }
});

// --------------------------------------------------
// STAGE - 2 -- create a task

app.post("/tasks", async(req, res) => {
  if (Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Body of POST request cannot be empty" });
    return;
  } else if (!req.body.title) {
    res.status(400).json({ error: "Title not found in request" });
  } else {
    // .trim() method removes the extra spaces before and after the string
    if (req.body.title.trim() === "") {
      res.status(400).json({ error: "Title cannot be empty" });
      res.end();
    } else {
      const task = await pool.query(`
        INSERT INTO tasks(title,done) VALUES($1,$2) RETURNING *;
      `,[req.body.title,false]); 
      res.status(201).json(await task.rows) ;
    }
  }
  //console.log(typeof(req.body));
});

// --------------------------------------------------
// STAGE - 3  - Update and delete 

app.put("/tasks/:id", async(req, res) => {
  const curr_id = req.params.id;
  let exists = false;

  let task = await pool.query(`
    SELECT * FROM tasks WHERE id = $1 ;
  `,[curr_id]);
  if(task.rowCount != 0){
    exists = true ;
  }

  if (!exists) {
    res.status(404).json({ error: `Task ${req.params.id} not found` });
  } else if (Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Body of PUT request cannot be empty" });
  } else if (!req.body.title === undefined && req.body["done"] === undefined) {
    res.status(400).json({ error: "Title not found in request" });
  } else if (req.body["done"] !== undefined) {
    
    if (req.body.title !== undefined && req.body.title.trim() !== "") {
      task = await pool.query(`
        UPDATE tasks SET title = $1 , done = $2 WHERE id = $3 RETURNING * ;
      `,[req.body.title,req.body.done,curr_id]);
    }else{
      task = await pool.query(`
        UPDATE tasks SET done = $2 WHERE id = $3 RETURNING * ;
      `,[req.body.done,curr_id]);
    }
    res.json(task.rows);

  } else {
    // .trim() method removes the extra spaces before and after the string
    if (req.body.title.trim() === "") {
      res.status(400).json({ error: "Title cannot be empty" });
    } else {
      const hello = req.body.done === undefined ? task.rows[0].done : req.body.done;
      task = await pool.query(`
        UPDATE tasks SET title = $1 , done = $2 WHERE id = $3 RETURNING * ;
      `,[req.body.title,hello,curr_id]);

      res.status(200).json(task.rows) ;
    }
  }
});
// important note : javascript returns undefined if we try to access a key that doesnt exist
app.delete("/tasks/:id", async(req, res) => {
  let exists = false;
  const task = await pool.query(`
    SELECT * FROM tasks WHERE id = $1
  `,[req.params.id]);
  exists = task.rowCount != 0 ;
  
  if(!exists) {
    res.status(404).json({ error: `Task ${req.params.id} not found` });
  }else{
    await pool.query(`
      DELETE FROM tasks WHERE id = $1
    `,[req.params.id]);
    res.status(204).end();
  }
});


// --------------------------------------------------
// STAGE - 0
app.listen(PORT, () => {
  console.log(`App is listening to port: ${PORT}`);
});
