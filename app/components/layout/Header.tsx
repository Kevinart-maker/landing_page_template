import ClickSpark from "../ui/ClickSpark";
import Hyperspeed from "../ui/Hyperpspeed";
import Iridescence from "../ui/Iridescence";
import SplitText from "./SplitText";

export default function Header() {
  return (
    <ClickSpark
      sparkColor='#fff'
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className='overflow-hidden w-full h-[99vh] relative text[var(--text)]'>
        
        <header className="absolute flex flex-col gap-6 items-center justify-center inset-0 z-50  text-xs md:text-lg"> 
          <div className="flex flex-col items-center text-center gap-2 mb-3">
            <div className="cursor-default px-4 md:px-6 py-1 md:py-2 text-white text-xs rounded-[3rem] border border-[#474747] flex items-center gap-3 blurry">
                <div className="relative w-fit h-fit flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center zoom -z-10"/>
                  <span
                  className="inline-block w-[10px] h-[10px] rounded-full bg-[#03bccb] animate-pulse"
                  aria-label="Online status"
                  />
              </div>
              Built for dealers, powered by connections
            </div>
              {/* <AnimatedText /> */}
            <SplitText 
              delay={30}
              duration={0.2}
              className="font-bold text-[2rem] md:text-[4rem] h-fit text[var(--text)] text-center leading-[0.9] tracking-tight"/>

            <p className="text-sm">Join a platform where relationships drive revenue. <br /> A simple platform designed to help you share, grow and reach more people.</p>
          </div>

          <div className="rounded-[3rem] px-6 pl-[2rem] py-2 bg-[var(--foreground)] text-[var(--background)] flex items-center gap-4 overflow-hidden group relative cursor-pointer">
            <div className="rounded-[100%] blink w-[9px] h-[9px] absolute left-[8%] bg-[#03bccb] group-hover:scale-[10000%] transition-all duration-700 z-10"></div> 
            <a href="https://kevinodeyemi.com" target="_blank" className="z-10 text-sm text-center group-hover:text-white transition-all duration-700 w-full">Get Early Access</a>
          </div>

        </header>
        
        <div className="relative w-full h-full opacity-25">
          <div className="absolute inset-0 bg-[var(--header)] pointer-events-none" />
          <Hyperspeed />
        </div>
      </div>
    </ClickSpark>
  );
}