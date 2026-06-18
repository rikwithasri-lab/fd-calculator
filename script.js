document.addEventListener('DOMContentLoaded', function() {
    const investmentInput=document.getElementById("investment");
const interestRateInput=document.getElementById("interest-rate");
const timeperiodInput=document.getElementById("time-period");
investmentInput.addEventListener("input", function(){
    updatedinvestmentvalue(this.value);
});
interestRateInput.addEventListener("input", function(){
    updatedinterestRatevalue(this.value);
});
timeperiodInput.addEventListener("input", function(){
    updatedtimeperiodvalue(this.value);
});
//updatedinvestmentvalue(investmentInput.value);
//updatedinterestRatevalue(interestRateInput.value);
//updatedtimeperiodvalue(timeperiodInput.value);

function updatedinvestmentvalue(value){
    document.getElementById("investment-value").innerText=parseFloat(value).toLocaleString('en-IN');
}
function updatedinterestRatevalue(value){
    document.getElementById("interest-rate-value").innerText=parseFloat(value).toFixed(1) + "%";
}
function updatedtimeperiodvalue(value){
    document.getElementById("time-period-value").innerText=value;
}
window.calculator = function(){
    const p=parseFloat(document.getElementById("investment").value);
    const r=parseFloat(document.getElementById("interest-rate").value);
    const t=parseFloat(document.getElementById("time-period").value);
    const n=4;
    const total=p*Math.pow(1 + r/(n*100), n*t);
    const i=total-p;
    document.getElementById("invested-amount").innerText=`${p.toLocaleString('en-IN')}`;
    document.getElementById("estimated-return").innerText=`${Math.round(i).toLocaleString('en-IN')}`;
    document.getElementById("total-value").innerText=`${Math.round(total).toLocaleString('en-IN')}`;
}
});