export default function Footer() {
  return (
    <div className="w-screen  bg-pink-500 rounded-t-[50vw] px-[5vw] leading-[3vw] flex items-center gap-10 justify-center py-3">
      <span className="font-[font2] text-[6vw] text-[#D3FD50]"><span className="text-center text-[5.5vw]">C</span>ontact us</span>
      <img src="/image/image.png" className="w-[5vw] h-[5vw]" alt="" />
      <div className="flex gap-10 items-center">
        <a href="https://linkedin.com/in/chandan-kumar-806638257"><img src="/image/linkdin.png" alt="" className="w-[5vw] h-[5vw]" /></a>
        <a href="https://www.instagram.com/__chndn_singh_?igsh=MWUxMmc4MnZqZXFzdA=="><img src="/image/instagram.png" alt="" className="w-[5vw] h-[5vw]" /></a>
        <a href="mailto:chandansingh0708cs@gmail.com"><img src="/image/gmail.png" alt="" className="w-[5vw] h-[5vw]" /></a>
      </div>
    </div>
  )
}
