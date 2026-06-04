/*
 Q1 — ATM Transaction Analyzer
Create:
analyzeTransactions(arr)
Input:
[500,-200,1000,-700,-300]
Rules:
positive → deposit
negative → withdrawal
Output:
=
Total Deposited: 1500
Total Withdrawn: 1200
Final Balance Change: 300
 */

let amount = [500,-200,1000,-700,-300]
let positive =0;
let negative = 0;
let balance = 0;
let myfunction = (arr)=>
{
    if(arr>0)
    {
        positive=positive+arr;   
    }
    else
    {
        negative=negative+arr
    }
};
amount.forEach(myfunction);
console.log("The total amount deposited by the user is:" + " " + positive);
console.log("The total amount withdrawn by the user is:" + " " + negative);
balance = negative + positive  ;
console.log("The total users balance:" + " " + balance)