import imgsrc from './assets/img1.png';
export default function Section1(){
    return(
         <div className=" bg-[#0A0C1B] w-full h-screen relative">
    <section className=" container flex justify-center items-center  w-full h-screen  ">
      <div className="w-[500px] bg-[#1B1937] h-[400px] flex flex-col justify-center items-center gap-6 rounded-tl-lg  rounded-bl-lg">
        <div className="w-[400px] h-[110px]">
          <h1 className="font-bold text-[36px] text-white">Get <span className="text-[#AB5CDB]">insights</span> that help<br/> your business grow.</h1>
        </div>
          <div className="w-[374px] h-[75px]">
            <p className="font-normal text-[15px] text-[#cccccc]">Discover the benefits of data analytics and make<br/> better decisions regarding revenue, customer<br/>  experience, and overall efficiency.</p>
          </div>
            <div className="w-[354px] h-[53px] flex justify-between items-center">
              <div className="w-[82px] h-[53px] ">
                <h2 className="font-bold text-[24px] text-[#FFFFFF]">10k+</h2>
                <h3 className="font-normal text-[12px] text-[#cccccc]">COMPANIES</h3>
              </div>
                <div className="w-[82px] h-[53px] ">
                   <h2 className="font-bold text-[24px] text-[#FFFFFF]">314</h2>
                <h3 className="font-normal text-[12px] text-[#cccccc]">TEMPLATES</h3>
                </div>
                  <div className="w-[82px] h-[53px] ">
                     <h2 className="font-bold text-[24px] text-[#FFFFFF]">12M+</h2>
                <h3 className="font-normal text-[12px] text-[#cccccc]">QUERIES</h3>
                  </div>
            </div>
      </div>
       <div className="w-[500px]  h-[400px] rounded-tl-lg  rounded-bl-lg">
        <img className='w-full h-full' src={imgsrc} alt="photo" />
       </div>
    </section>
    </div>
    )
}