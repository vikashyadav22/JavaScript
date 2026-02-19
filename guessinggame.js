 const max=prompt( "enter the max number");
 console.log(max);
 const random=Math.floor(Math.random()*max)+1;
 let guess=prompt("guess the number");
 while(true){
    if (guess=="quit");
    break;
 }
 if( guess==random){
    console.log("you are right!congrats!!");

 } else{
   guess= prompt("your guess was wrong.please try again");
 }