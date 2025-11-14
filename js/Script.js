setInterval(()=>{
    const d =new Date();
    document.getElementById("time").innerHTML =d.toLocaleTimeString();
    document.getElementById("date").innerHTML =d.toDateString();

},1000);