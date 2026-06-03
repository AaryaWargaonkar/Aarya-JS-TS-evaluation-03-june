
const db = require('./db');
function insertData(name,salary){
    const user=[name,salary];
    db.query("insert into emp(name,salary) values(?)",[user],(err)=>{
        if(err){
            console.log(err);
            
        }else{
            console.log("inserted.....");
            
        }
    })
}
insertData("tom",12500);




function updateData(name,id){
    const user=[name,id]
    db.query("update emp set name=(?) where id=(?)",user,(err)=>{
        if(err){
            console.log(err);
            
        }else{
            console.log("update......");
            
        }
    })

}
//updateData("tommy",1);



function deleteData(id){
    db.query("delete from emp where id=(?)",[id],(err)=>{
        if(err){
            console.log(err);
            
        }else{
                console.log("deleted.....");
                
            }
    })
}
//deleteData(1);


function showData(){
    db.query("select * from emp",(err,result)=>{
        if(err){
            console.log(err);
            
        }else{
            console.log(result);
            
        }
    })
}
// showData();