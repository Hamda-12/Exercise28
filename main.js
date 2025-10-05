function results(){
return new Promise((resolve, reject) =>{
 setTimeout(() =>{
const success = true;
if (success){
resolve({name: "hamdi", id: "12b"})
   }
 else{
reject("this person failed");
 }
}, 2000)
})
}

async function displayresalts(){
    try {
        console.log("waiting person's deata... ")
        const person = await results();
        console.log("person data :", person);
    }
    catch( fail){
        console.log("failed :", fail);
    }
}

displayresalts();



