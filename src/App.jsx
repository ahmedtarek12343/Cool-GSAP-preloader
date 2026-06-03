import "./App.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function App() {
  useGSAP(() => {
    document.body.style.overflow = "hidden";
    const tl = gsap
      .timeline({
        onComplete: () => {
          document.body.style.overflow = "auto";
        },
      })
      .to(".line", {
        scaleY: 1,
        duration: 1,
        transformOrigin: "top",
        delay: 1,
      })
      .to(".line", {
        scaleY: 0,
        transformOrigin: "bottom",
      })
      .to(".ready", {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      })
      .to(".sure", {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      })
      .to(".blocks", {
        yPercent: -100,
        duration: 1,
        stagger: 0.03,
        ease: "power2.out",
      })
      .to(".image", { scale: 1, duration: 1, ease: "power2.out" })
      .from(".heading", {
        yPercent: 100,
        duration: 1,
        ease: "power2.out",
      })
      .from(".paragraph", {
        opacity: 0,
        y: 70,
        duration: 1,
        ease: "power2.out",
      })
      .from("button", {
        opacity: 0,
        y: 70,
        duration: 1,
        stagger: 0.1,
        ease: "back.out",
      });

    console.log(tl.getChildren());
  });
  return (
    <>
      <div className="overflow-hidden relative h-screen">
        <div className="overlay absolute z-1 left-0 pointer-events-none top-0 w-full h-full flex">
          <div className="blocks flex-1 bg-blue-900 text-center flex items-center justify-center p-5">
            <p className="text-gray-400 text-4xl my-5 opacity-0 text-center ready">
              You ready?
            </p>
          </div>
          <div className="line absolute left-1/2 z-5 scale-y-0 -translate-x-1/2 top-0 bg-white w-1 h-screen"></div>
          <div className="blocks flex-1 bg-blue-900 text-center flex items-center justify-center p-5">
            <p className="text-gray-400 opacity-0 text-4xl my-5 text-center sure">
              Sure!
            </p>
          </div>
        </div>
        <div className="absolute left-0 top-0 w-full bg-black mx-auto px-5 flex flex-col items-center justify-center h-screen">
          <img
            src="/21633.webp"
            className="image scale-40 absolute top-0 left-0 w-full h-full object-cover"
            alt=""
          />
          <div className="max-w-6xl mx-auto">
            <h1 className="text-8xl font-bold text-center text-gray-100 overflow-hidden">
              <p className="heading">Main Title</p>
            </h1>

            <p className="text-gray-400 text-2xl my-5 text-center paragraph">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui
              perspiciatis consequatur, animi laboriosam consectetur illo
              aperiam tempore. Suscipit aliquam, officiis aliquid ipsam nostrum,
              eaque animi reiciendis illo perferendis natus velit!
            </p>
            <div className="flex flex-row justify-center items-center gap-5 my-5">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                Click Me
              </button>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
                Click Me
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
                Click Me
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="h-screen bg-white"></div>
    </>
  );
}

export default App;
