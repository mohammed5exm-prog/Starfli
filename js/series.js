const smodal=document.getElementById("seriesmodel");
const cbtn=document.querySelector(".close");
const stitle=document.getElementById("series-title");
const sdesc=document.getElementById("series-desc");
const sepisodes=document.getElementById("series-episodes");

const seriesdata ={
    1:{
        title:"فهد البطل",
        desc:"مسلسل مصري 2025",
        episodes: "30"
    },
    2:{
        title:"اقامة جبرية",
        desc:"مسلسل مصري 2025",
        episodes:"30"
    },
    3:{
        title:"العتاولة",
        desc:"مسلسل مصري 2025",
        episodes:"30"
    },
    4:{
        title:"حكيم باشا",
        desc:"مسلسل مصري 2025",
        episodes:"30"
    },
    5:{
        title:"تحت سابع ارض",
        desc:"مسلسل سوري 2025",
        episodes:"30"
    },
    6:{
        title:"LUTHER",
        desc:"مسلسل اجنبي 2025",
        episodes:"30"
    },
    7:{
        title:"FEAR",
        desc:"مسلسل اجنبي 2025",
        episodes:"30"
    },
    8:{
        title:"REACHER",
        desc:"مسلسل اجنبي 2025",
        episodes:"30"
    },
    9:{
        title:"BLACK SPOT",
        desc:"مسلسل اجنبي 2025",
        episodes:"30"
    },
    10:{
        title:"TASK",
        desc:"مسلسل اجنبي 2025",
        episodes:"30"
    },
    11:{
        title:"SOLO LEVELING",
        desc:"مسلسل انمي 2025",
        episodes:"24"
    },
    12:{
        title:"DR.STONE",
        desc:"مسلسل انمي 2025",
        episodes:"24"
    },
    13:{
        title:"قاتل الشياطين",
        desc:"مسلسل انمي 2025",
        episodes:"24"
    },
    14:{
        title:"هجوم العمالقة",
        desc:"مسلسل انمي 2025",
        episodes:"24"
    },
    15:{
        title:"جوجوستو كايسن",
        desc:"مسلسل انمي 2025",
        episodes:"24"
    },
};

document.querySelectorAll(".btn-t").forEach(btn=>{
    btn.addEventListener("click",e=>{
        e.preventDefault();
        const seriesid =btn.getAttribute("data-series");
        stitle.textContent=seriesdata[seriesid].title;
        sdesc.textContent=seriesdata[seriesid].desc;
        sepisodes.textContent= "عدد الحلقات:" + seriesdata[seriesid].episodes;
        smodal.style.display="flex";
    });
});

cbtn.addEventListener("click", e=> {
    if(e.target === smodal){
        smodal.style.display="none";
    }
});

window.addEventListener("click",e=>{
    if(e.target === smodal){
        smodal.style.display="none";
    }
});













