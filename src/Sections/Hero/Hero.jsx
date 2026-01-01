import "./Hero.css"
import heroImg from "../../assets/img/heroImg.jpg"

export default function Hero() {
  return (
    <div className="CP heroContainer">
        <div className="heroLeft">
            <p className="heroTitle">Streamlined Technical Support for Any Business</p>
            <p className="heroDesc">Receive, track, and resolve customer issues with an all-in-one ticketing and membership system.</p>
            <a href="/" className="g-btn heroBtn" target="_blank">Try By Yourself</a>
        </div>
        <div className="heroRight rounded-xl overflow-hidden">
            <img src={heroImg} alt="" />
        </div>
    </div>
  )
}
