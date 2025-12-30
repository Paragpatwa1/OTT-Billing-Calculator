function getRate(minutes, service){

    if(minutes <= 100){
        if(service === "hotstar") return 2;
        if(service === "netflix") return 5;
        if(service === "prime") return 3;
    }
    else if(minutes <= 500){
        if(service === "hotstar") return 3;
        if(service === "netflix") return 6;
        if(service === "prime") return 4;
    }
    else if(minutes <= 1000){
        if(service === "hotstar") return 5;
        if(service === "netflix") return 7;
        if(service === "prime") return 6;
    }
    else{
        if(service === "hotstar") return 8;
        if(service === "netflix") return 10;
        if(service === "prime") return 9;
    }
}

function calculateBill(){

    const hotstar = Number(document.getElementById("hotstar").value);
    const netflix = Number(document.getElementById("netflix").value);
    const prime   = Number(document.getElementById("prime").value);
    const evening    = Number(document.getElementById("evening").value);

    const hotBill = hotstar * getRate(hotstar,"hotstar");
    const netBill = netflix * getRate(netflix,"netflix");
    const primeBill = prime * getRate(prime,"prime");

    let total = hotBill + netBill + primeBill;


    document.getElementById("result").innerHTML =
        `Hotstar Bill = ${hotBill} <br>
         Netflix Bill = ${netBill} <br>
         Prime Bill = ${primeBill} <br><br>
         <b>Total Bill = ${total}</b>`;
}
