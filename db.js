const  mysql=require('mysql2')
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"aArya1003#mysql",
    port:3307,
    database:"Bank"
})
db.connect((err)=>{
    if(err){
      console.log(err)
} else{
    console.log("Connected...")
}}
)
module.exports=db