
function getRate(minutes, service)
 {
    if (minutes <= 100) {
        if (service === "hotstar") 
            return 2;
        if (service === "netflix")
             return 5;
          if (service === "amazon prime")
            return 3;
    } 
    else if (minutes <= 500) {
        if (service === "hotstar") 
            return 3;
        if (service === "netflix") 
            return 6;
      if (service === "amazon prime")
            return 4;
    } 
    else if (minutes <= 1000) {
        if (service === "hotstar") 
            return 5;
        if (service === "netflix") 
            return 7;
        if (service === "amazon prime")
            return 6;
    } 
    else {
        if (service === "hotstar") 
            return 8;
        if (service === "netflix")
             return 9;
      if (service === "amazon prime")
            return 7;
    }
}

function calculateBill() {
    const service = document.getElementById("service").value;
    const minutes = Number(document.getElementById("minutes").value);
    const rate = getRate(minutes, service);
    const total = rate * minutes;
    document.getElementById("result").innerText = `Total Bill: $${total}`;
}
document.getElementById("calculateBtn").addEventListener("click", calculateBill);


    

