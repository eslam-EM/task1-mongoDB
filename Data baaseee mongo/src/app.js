
const mongodb = require ('mongodb')
const mongoClient = mongodb.MongoClient
const connectionUrl = 'mongodb://127.0.0.1:27017'

const dbname = 'mongo-task' 

mongoClient.connect (connectionUrl , (error , resulte)=>{
    if (error) {
        return console.log('error has occured')
    }
    console.log('the server is working')

    const db = resulte.db(dbname)
    


    // point1

        // db.collection('student').insertOne({
        //     name:'Ahmed',
        //     age: 27
        // },(error,data)=>{
        //     if(error){
        //         return console.log('error has occured')

        //     }console.log(data.insertedId)
        // }
        // )
        // db.collection('student').insertOne({
        //     name:'Omar',
        //     age: 27
        // },(error,data)=>{
        //     if(error){
        //         return console.log('error has occured')

        //     }console.log(data.insertedId)
        // }
        // )



    // point 2


        // db.collection('student').insertMany(
        // [
        //     {
        // name:'KHALED',
        // age:27
        //     },
        //     {
        // name:'Islam',
        // age:27
        //     },
        //     {
        // name:"mennatullah",
        // age:27
        //     },
        //     {
        // name:"Aya",
        // age:27
        //     },
        //     {
        // name:"saad",
        // age:27
        //     },
        //     {
        // name:"alaa",
        // age:41
        //     },
        //     {
        // name:"mona",
        // age:41
        //     },
        //     {
        // name:"ESLAM",
        // age:41
        //     },
        //     {
        // name:"Ahmed",
        // age:41
        //     },
        //     {
        // name:"Noha",
        // age:41
        //     }
        // ],(Error,data)=>{
        //     if(error){
        //         return console.log('Unable to insert data ')
        //     }console.log(data.insertedCount)
        // })




        // point 3 and 4
        // db.collection('student').find({age:27}).limit(3).toArray((error,data)=>{
        //     if(error){
        //         return console.log('ERRRORRRR')
        //     }console.log(data)
        // })






// point5,6

// db.collection("student").updateMany(
//     { name: { $in: ["KHALED", "Islam", "mennatullah", "Aya"] } },
//     { 
//         $set: { name: "SALAH" }, 
//         $inc: { age: 3 }
    // }) 

    // point7

// db.collection('student').updateMany({},{
//         $inc: {age: 10}
//     }).
//     then((data)=>{console.log(data.modifiedCount)})
//     .catch((error)=> {console.log(error)})


// point8,9


    //     db.collection('student').deleteMany({})
    // .then((data)=>{console.log(data.deletedCount)})
    // .catch((error)=> {console.log(error)})



})