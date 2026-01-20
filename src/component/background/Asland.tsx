import ModalLogin from "../../Layout/LoginPage/CPN/ModalLogin";
import Galaxy from "./Galaxy";



const Asland = () => {
  return (
 <div className="relative" style={{ flex:"item-center", display:"flex", width: '100%', height: '98vh', position: 'relative' , cursor:'pointer' }}>
  <Galaxy
    starSpeed={0.5}
    density={3}
    hueShift={105}
    speed={1}
    glowIntensity={0.2}
    saturation={0}
    mouseRepulsion
    repulsionStrength={0.5}
    twinkleIntensity={0.15}
    rotationSpeed={0.1}
    transparent
  />
   <div className="absolute items-center top-1/10 left-[35%] ">
    <ModalLogin />
   </div>
</div>



  )
}

export default Asland