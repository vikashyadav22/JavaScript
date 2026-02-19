let favouritemovie="avatar";
let guess=prompt(" guess my favourite movie");
while(  (guess!=favouritemovie)&&(guess!="quiet"))
{
   console.log("true");
   guess=prompt(" please try again");
}
if(guess==favouritemovie){
   console.log("congrats!!");
}
   
