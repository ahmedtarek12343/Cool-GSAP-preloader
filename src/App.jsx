import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CustomEase from "gsap/src/CustomEase";
import SplitText from "gsap/src/SplitText";
import ScrollTrigger from "gsap/src/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger);

CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");
const App = () => {
  useGSAP(() => {
    const counter = { value: 0 };
    const num = document.querySelector(".number");
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // GSAP time is in seconds, Lenis expects ms
    });

    gsap.ticker.lagSmoothing(0);

    gsap.set(".img-wrapper", {
      clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
    });
    gsap.set(".img-wrapper img", {
      scale: 3,
    });

    const links = new SplitText(".navlink", {
      type: "lines",
      mask: "lines",
      smartWrap: true,
    });
    const logo = new SplitText(".navlogo", {
      type: "lines",
      mask: "lines",
      smartWrap: true,
    });

    const main = new SplitText(".main-text h2", {
      type: "chars",
      mask: "chars",
      smartWrap: true,
    });

    const ltext = new SplitText(".loader-text", {
      type: "chars",
      mask: "chars",
      smartWrap: true,
    });

    const tl = gsap.timeline();
    tl.to(counter, {
      value: 100,
      onUpdate: () => {
        num.textContent = Math.floor(counter.value);
      },
      duration: 4,
      ease: "expo.out(2)",
    }).to(
      "h1",
      {
        scale: 12,
        transformOrigin: "left bottom",
        duration: 4,
        ease: "power4.out",
        onComplete: () => {
          const st = new SplitText(".number", {
            type: "chars",
            mask: "chars",
            smartWrap: true,
          });
          gsap.to(st.chars, {
            xPercent: -100,
            stagger: 0.01,
            duration: 1,
            delay: 0.5,
            ease: "glide",
          });
        },
      },
      "<",
    );
    tl.to(".img-wrapper", {
      clipPath: "polygon(35% 35%, 65% 35%, 65% 65%, 35% 65%)",
      delay: 1,
      duration: 1.5,
      ease: "glide",
    })
      .to(
        ".img-wrapper img",
        {
          scale: 1.5,
          duration: 1.5,
          ease: "glide",
        },
        "<",
      )
      .to(".img-wrapper", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "glide",
      })
      .to(
        ".img-wrapper img",
        {
          scale: 1,
          duration: 1.5,
          ease: "glide",
        },
        "<",
      )
      .to(
        ".progress",
        {
          scaleX: 1,
          ease: "expo.inOut",
          duration: 1,
        },
        "<",
      )
      .from(
        links.lines,
        {
          yPercent: 100,
          stagger: 0.05,
        },
        "<0.6",
      )
      .from(
        main.chars,
        {
          xPercent: 100,
          duration: 1,
          stagger: 0.02,
          ease: "glide",
        },
        "<",
      )
      .from(
        ltext.chars,
        {
          yPercent: 100,
          stagger: 0.02,
          ease: "hop",
        },
        "<",
      )
      .from(
        logo.lines,
        {
          yPercent: 100,
          stagger: 0.02,
        },
        "<",
      );
  });
  return (
    <div className="">
      <div className="h-screen p-6 relative overflow-hidden">
        <h1 className="text-xl md:text-6xl absolute bottom-12 left-0 max-w-5xl font-bold heading text-white">
          <div className="number">0</div>
        </h1>
        <div className="img-wrapper w-full h-full absolute top-0 right-0">
          <img
            className="h-full w-full object-cover"
            src="/21633.webp"
            alt=""
          />
        </div>
        <div className="navbar fixed top-5 left-5 text-white w-[92%] flex items-center justify-between">
          <div className="navlogo">Logo</div>
          <ul className="flex gap-10 items-center">
            <li className="navlink">Home</li>
            <li className="navlink">About</li>
            <li className="navlink">Contact</li>
          </ul>
        </div>
        <div className="loader absolute bottom-15 left-1/2 -translate-x-1/2 bg-white/10 rounded w-[96%] h-[1px] overflow-hidden">
          <div className="progress absolute bg-white inset-0 scale-x-0 origin-left" />
        </div>
        <div className="main-text absolute bottom-25 left-1/2 -translate-x-1/2  text-white">
          <h2 className="text-[20vw] leading-[0.8] font-bold heading text-white uppercase ">
            {" "}
            Canon
          </h2>
        </div>
        <div className="text-loader absolute bottom-7 text-white -translate-x-1/2 left-1/2 w-[96%] flex justify-between items-center">
          <span className="loader-text">Hello</span>
          <span className="loader-text">Hello</span>
          <span className="loader-text">Hello</span>
        </div>
      </div>
      <div className="h-screen p-6 bg-black"></div>
    </div>
  );
};

export default App;
