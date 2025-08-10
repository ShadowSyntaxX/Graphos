let locoScroll;

function keepScrollAlive() {
    if (locoScroll) locoScroll.update();
    requestAnimationFrame(keepScrollAlive);
}

function loaderAnimation () {
    var tl = gsap.timeline();

    tl.from (".line h1, .line h2" , {
        opacity: 0,
        y : 70,
        stagger: 0.2,
        duration: 0.6,
        delay: 0.5,
    })

    tl.from (".message" , {
        opacity: 0,
    })

    tl.from (".line1-part1 h5,h6" , {
        opacity: 0
    })

    tl.from (".line1-part1" , {
        opacity: 0
    })

    tl.from (".line1-part1, .line h2" , {
        onStart: function () {
            var CountDown = document.querySelector ('.line .line1-part1 h5');
        var grow = 0;
        setInterval(() => {
        if (grow<100) {
            CountDown.innerHTML = grow++;
        } else {
            CountDown.innerHTML = grow;
        }
    },30);
        },
    })

    tl.to ('.loader' , {
        y: -700,
        opacity : 0,
        duration: 1,
        delay: 3.3,
    })

    tl.from (".landing-page" , {
        y: -1700,
        opacity: 0,
        delay: 0.7,
        duration: 1,
        ease: Power4,
    })

    tl.from (".landing-page .navBar h2,i" , {
        y: -100,
        opacity: 0,
        stagger: 0.25,
        duration: 0.23,
        delay: 0.5,
    })
    tl.from (".landing-page .div2 img" , {
        opacity: 0
    })

    gsap.from(".page2 .at h2", {
        scrollTrigger: {
            trigger: ".page2 .at h2",
            scroller: ".main", // 🚨 Important: specify the scroller
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
        },
        opacity: 0,
        y: 100,
        duration: 1
    });

    gsap.to(".card-2", {
        scrollTrigger: {
          trigger: ".card-2",
          scroller: ".main",
          start: "top 80%",
          end: "top 20%",
          scrub: true
        },
        scale: 1.1
      });
    gsap.to(".sec-2-card-3", {
        scrollTrigger: {
          trigger: ".sec-2-card-3",
          scroller: ".main",
          start: "top 80%",
          end: "top 20%",
          scrub: true
        },
        scale: 1.1
      });
    gsap.to(".sec-3 .that_me img", {
        scrollTrigger: {
          trigger: ".sec-3 .that_me img",
          scroller: ".main",
          start: "top 80%",
          end: "top 20%",
          scrub: true
        },
        scale: 1.1
      });
      
}

// Locomotive + ScrollTrigger sync
function smoothScroll() {
    
    const scrollContainer = document.querySelector(".main");

    const locoScroll = new LocomotiveScroll({
        el: scrollContainer,
        smooth: true,
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(scrollContainer, {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        },
        pinType: scrollContainer.style.transform ? "transform" : "fixed"
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
}

function page2videoreveal () {
    ScrollTrigger.create ({
        trigger: ".page2",
        scroller: ".main",
        start: "top 60%",
        once: true,
        onEnter : () => {
            gsap.set(".video-cover", { opacity: 1 });
            gsap.to (".video-cover" , {
                opacity: 0,
                duration: 0.2,
                delay: 15,
                ease: "power2.out"
            });
        },
    });
}

window.onload = () => {
    Shery.imageEffect(".card-1", {
      style: 5, // ensures gooey reveal from top image
      gooey: true,
      config: {
        a: { value: 2.9 },
        b: { value: 0.8 },
        aspect: { value: 1 },
        ignoreShapeAspect: { value: true },
        shapePosition: { value: { x: 0, y: 0 } },
        shapeScale: { value: { x: 0.5, y: 0.5 } },
        shapeEdgeSoftness: { value: 0.2 },
        shapeRadius: { value: 0 },
        displaceAmount: { value: 0.5 },
        durationIn: { value: 1.5 },
        durationOut: { value: 1 },
        scrollLerp: { value: 0.07 },
        currentScroll: { value: 0 },
        masker: { value: true },
        maskVal: { value: 1.24 },
        noise_speed: { value: 0.2 },
        noise_scale: { value: 10 },
        noise_height: { value: 0.5 },
        metaball: { value: 0.35 },
        discard_threshold: { value: 0.5 },
        antialias_threshold: { value: 0 },
        scrollType: { value: 0 },
        geoVertex: { value: 1 },
        noEffectGooey: { value: false },
        onMouse: { value: 0 },
        growSize: { value: 4 },
        infiniteGooey: { value: false }
      }
    });
  };

    page2videoreveal();
    keepScrollAlive();
    smoothScroll();
    loaderAnimation();