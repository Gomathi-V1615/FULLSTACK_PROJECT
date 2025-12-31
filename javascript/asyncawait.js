async function asyncAwaitex(){
var promise=new Promise((asynAwait)=>
{
    setTimeout(()=>
    {
 asynAwait("this is a sample code ")
    },1000)
})
console.log(await promise)
}

asyncAwaitex()