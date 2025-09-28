const modal=document.getElementById("moviemodal");
const closebtn =document.querySelector(".close");
const modaltitle =document.getElementById("modal-title");
const modaldesc =document.getElementById("modal-desc");

const movies ={
    1:{
        title:"فيلم الصفا ثانوية بنات",
        desc:"بطولة علي ربيع 2023"
    },
    2:{
        title:"اسد اسود",
        desc:"بطولة محمد رمضان 2025"
    },
    3:{
        title:"روكي الغلابة",
        desc:"بطولة دنيا سمير غانم2025"
    },
    4:{
        title:"الشاطر",
        desc:"بطولة امير كرارا 2025"
    },
    5:{
        title:"احمد واحمد",
        desc:"بطولة احمد فهمي2025 "
    },
    6:{
        title:"SINNERS",
        desc:"فيلم اجنبي جديد2025"
    },
    7:{
        title:"JOKAER",
        desc:"فيلم اجنبي جديد2025"
    },
    8:{
        title:"DRAGON",
        desc:"فيلم اجنبي جديد2025"
    },
    9:{
        title:"WOLFMAN",
        desc:"فيلم اجنبي جديد2025"
    },
    10:{
        title:"THE GORGE",
        desc:"فيلم اجنبي جديد2025"
    },
    11:{
        title:"ULTRAMAN",
        desc:"فيلم انمي جديد2025"
    },
    12:{
        title:"BLUELOCK",
        desc:"فيلم انمي جديد2025"
    },
    13:{
        title:"INSIDE OUT 2",
        desc:"فيلم انمي جديد2025"
    },
    14:{
        title:"ONE PUNCH MAN",
        desc:"فيلم انمي جديد2025"
    },
    15:{
        title:"السنافر",
        desc:"فيلم انمي جديد2025"
    },
    
    
};

document.querySelectorAll(".btn-t").forEach(btn=>{
    btn.addEventListener("click",e=> {
        e.preventDefault();
        const movieid=btn.getAttribute("data-movie");
        modaltitle.textContent=movies[movieid].title;
        modaldesc.textContent=movies[movieid].desc;
        modal.style.display="flex";
    });
});

closebtn.addEventListener("click",()=>{
    modal.style.display="none";
});

window.addEventListener("click",e=>{
    if(e.target===modal){
        modal.style.display="none";
    }
});
