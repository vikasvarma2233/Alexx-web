function neww(){
    
gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#papa"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the ".smooth-scroll" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#papa", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#papa").style.transform ? "transform" : "fixed"
});

// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}

neww();






// const scroll = new LocomotiveScroll({
//     el: document.querySelector('[data-scroll-container]'),
//     smooth: true
// });

let butt=document.getElementsByTagName("i");
let added=document.getElementById("nav");

for(let i of butt){
    i.addEventListener("click",()=>{
        added.classList.toggle("active");
    })
}

var tl=gsap.timeline();





function action(){
    let a=0;
    setInterval(()=>{
         a=a + Math.floor(Math.random()*20);
         if(a<100){
           
            document.querySelector("#change").innerHTML=a + "%";
            
         }else{
            a=100;

            document.querySelector("#change").innerHTML= a+"%";
         }
    },100);
}



tl.to("#slidder h1",{
    // scale:1.2,
    delay:0.5,
    duration:0.8,
    onstart:action(),
})

// const scroll = new LocomotiveScroll({
//     el: document.querySelector('[data-scroll-container]'),
//     smooth: true
// });

tl.to("#log",{
    y:6,
    repeat:"-1",
    duration:0.4,
    yoyo:true,

})

tl.to("#slidder",{
    top:"-100vh",
    // delay:0.3,
    duration:0.8,
})


tl.from("#log , .list_bar li ",{
    opacity:0,
   stagger:0.2,
    y:-20,

    duration:0.7,
});

tl.from("#fr-img",{
   
  scale:0,
  opacity:0,
  duration:1,
})

tl.from("#first_col h1 , p",{
    y:50,
    opacity:0,
    duration:0.5,
    stagger:0.3
})
tl.from(".btn_container",{
    scale:0.9,
    opacity:0,
    duration:0.3,
})

// tl.from("#container",{
//     opacity:0,
//     y:10,
//     duration:0.5,
//     // delay:0.5,
// })
tl.to("#trigg",{
    
    delay:0.2,
    transform:"translateX(-60%)",
    scrollTrigger:{
        trigger:"#container",
        scroller:"#papa",
        // markers:true,
        start:"top 90%",
        pin:true,
        end:"bottom 30%",
        scrub:2,

    }
})
tl.from("#third h1",{
    x:"-100",
    opacity:0,
    duration:0.3,
    delay:2,

})


tl.from("#box",{
    y:100,
    opacity:0,
    duration:0.4,
    delay:0.5,
    stagger:0.2,
    // scrollTrigger:{
    //     trigger:"#third",
    //     scroller:"#papa",
    //     // markers:true,
    //     start:"top 90%",
    //     pin:true,
    //     end:"bottom 30%",
    //     scrub:2,

    // }
})

tl.from(".second-hold h1",{
    
         x:100,
         opacity:0,
         duration:0.4,
         scrollTrigger:{
            trigger:".forth_container ",
            scroller:"#papa",
            start:"top 0%",
        pin:true,
        end:"bottom 10%",
        scrub:2,
         }
}) 












