//1. HCF logic (Euclidean algorithm)
function gcd(a, b){
    //check if number is positive or not
    if(a<=0 || b<=0){
        return "❌ Please enter positive numbers only";
    }
    while(a>0 && b>0){
        if(a>b){
            a=a%b;
        }else{
            b=b%a;
        }
    }
    //the final hcf is non zero value
    if(a==0){
        return b;
    }else{
        return a;
    }
}
//2. to handle user interaction (called when the button is clicked)
function calculateHCF(){
    //get the value from the input fields
    const num1String=document.getElementById('num1').value;
    const num2String=document.getElementById('num2').value;
    //convert  strings to number
    let num1=parseInt(num1String);
    let num2=parseInt(num2String);
    //basic validation
    if(isNaN(num1) || isNaN(num2) || num1String.trim()===""||num2String.trim()===""){
        document.getElementById('hcfResult').textContent="please enter a valid numbers.";
        return;
    }
    //call the hcf function
    const result=gcd(num1,num2);
    document.getElementById('hcfResult').textContent=result;
}