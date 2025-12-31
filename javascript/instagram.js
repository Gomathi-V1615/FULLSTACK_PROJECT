//kind of instagram
var like=async()=>{
    let lik=false
    return new Promise((likepost,dislikepost)=>{
        if(lik){
            likepost(" your post is liked")
        }
        else{
          dislikepost(" your post is disliked")
        }  
        });
}
like().then((res)=>{
    console.log(res)
}).catch((rej)=>
{
    console.log(rej)
})

var share=async()=>{
    let s=true
    return new Promise((sharepost,unsharepost)=>{
        if(s){
            sharepost(" your post is liked")
        }
        else{
          unsharepost(" your post is disliked")
        }  
        });
}
share().then((res)=>{
    console.log(res)
}).catch(()=>
{
})

  /* var post=new Promise((Createpost,delpost)=>{
    console.log("post created")
})

post.then((res)=>{
    console.log(res)
}).catch(()=>
{
    console.log("VCET")
})

var post=async()=>{
    let create=false
    let post=new Promise((createpost,delpost)=>{
        if(create){
            createpost("post created")
        }
            
        else{
            delpost("post deleted")
        }
            
    })
    console.log(await post)
}
post() */