import React from 'react'
import logo from './assets/social media.png'
import logo2 from './assets/logo (12).png'
import logo3 from './assets/play button.png';
import logo4 from './assets/chart.png'
import logo5 from './assets/Group 74.png'
import logo6 from './assets/customers.png'
import logo7 from './assets/illustration (10).png'
import logo8 from './assets/Vector 2 (1).png'
import logo9 from './assets/Vector 2.4.png'
import logo10 from './assets/Vector 2.5.png'
import logo11 from './assets/Vector 2.6.png'
import logo12 from './assets/Group (13).png'
import logo13 from './assets/Group 4 (2).png'
import logo14 from './assets/illustrations.png'

export default function App() {
  return (
    <>
    <header style={{display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #D2E1FF", fontFamily: "sans-serif"}}>
      <div style={{display: "flex", gap: "20px", alignItems: "center"}}>
        <img src={logo2}/>
        <h4 style={{color: "#3D4F9F"}}>Home</h4>
        <h4>Blog</h4>
        <h4>Features</h4>
        <h4>Pricing</h4>
        <h4>Documentation</h4>
      </div>
      <div style={{display: "flex", gap: "30px", alignItems: "center"}}>
        <img src={logo}/>
        <button style={{padding: "10px", width: "100px", background: "#D2E1FF", border: "none", color: "blue", borderRadius: "px"}}>Get Started</button>
      </div>
    </header>
    <section style={{background: "#F4F7FF", height: "100vh", position: "relative"}}>
      <div style={{textAlign: "center", fontFamily: "sans-serif", padding: "20px"}}>
        <h4>PLAN YOUR LIFE</h4>
        <h1>Increase your <span style={{color: "#3D4F9F"}}>productivity</span></h1>
        <h3 style={{width: "600px", marginLeft: "350px"}}>Brute laoreet efficiendi id his, ea illum nonumes luptatum pro. Usu atqui laudem an, insolens gubergren similique est cu. Et vel modus congue vituperata.</h3>
        <img src={logo3}/>
        <img style={{width: "1320px", position: "absolute", left: "20px", top: "150px"}} src={logo4}/>
        <img style={{position: "absolute", left: "40px", top: "370px"}} src={logo5} />
      </div>
    </section>
      <img style={{width: "1340px"}} src={logo6}/>
      <section style={{display: "flex", justifyContent: "space-between", padding: "50px", background: "#F5F8FF", height: "600px"}}>
        <div>
          <h5>DESCTOP AND MONILE APP</h5>
          <h2>Plan and manage</h2>
          <p style={{width: "370px"}}>Brute laoreet efficiendi id his, ea illum nonumes luptatum pro. Usu atqui laudem an, insolens gubergren similique est cu. Et vel modus congue vituperata. Solum patrioque no sea. Mea ex malis mollis oporteat. Eum an expetenda consequat.</p>
          <button>View video</button>
          <button>See features</button>
        </div>
        <div>
          <img src={logo7} />
        </div>
      </section>
      <section style={{textAlign: "center", padding: "80px 20px"}}>
      <p className="subtitle" style={{fontSize: "12px", letterSpacing: "2px", color: "#8a94a6", marginBottom: "10px"}}>ABOUT US</p>
      <h1 className="title">Read about our app</h1>
      <div className="features">
        <div className="card">
          <div className="icon">
            <img src={logo8} />
          </div>
          <h3>Overview</h3>
          <p>Brute laoreet efficiendi id his, ea illum nonumes luptatum pro.</p>
        </div>
        <div className="card">
          <div className="icon">
            <img src={logo9}/>
          </div>
          <h3>Files</h3>
          <p>
            No vim nulla vitae intellegat. Ei enim error ius, solet atomorum
            conceptam ex has.
          </p>
        </div>
        <div className="card">
          <div className="icon">
            <img src={logo10} />
          </div>
          <h3>Meeting chats</h3>
          <p>
            Vim ne tacimates neglegentur. Erat diceret omittam at est.
          </p>
        </div>
        <div className="card">
          <div className="icon">
            <img src={logo11}/>
          </div>
          <h3>Save events</h3>
          <p>
            Nisl idque mel ea, nominavi voluptatum.
          </p>
        </div>
      </div>
      <div className="buttons">
        <button className="btn red">Read more</button>
        <span className="or">OR</span>
        <button className="btn blue">Get started</button>
      </div>
    </section>
        <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#f5f7fb" }}>
      <div style={{ display: "flex" }}>
        <div
          style={{
            flex: 1,
            background: "linear-gradient(135deg, #5b7cff, #6f8cff)",
            color: "white",
            padding: "60px 20px",
            textAlign: "center",
          }}>
          <img src={logo12}/>
          <h1 style={{ margin: "20px 0 10px" }}>89%</h1>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            Customers who have increased their productivity
          </p>
        </div>
        <div
          style={{
            flex: 1,
            background: "#e9edf7",
            padding: "60px 20px",
            textAlign: "center",
            color: "#4c6fff",
          }}>
          <img src={logo13}/>
          <h1 style={{ margin: "20px 0 10px" }}>3123</h1>
          <p style={{ fontSize: "14px" }}>
            Users who have used our application
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <p style={{ fontSize: "12px", letterSpacing: "2px", color: "#8a94a6" }}>
          OUR RESOURCES
        </p>
        <h2 style={{ color: "#2d3a5f", marginBottom: "40px" }}>
          Start reading our blog
        </h2>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            background: "white",
            display: "flex",
            alignItems: "center",
            padding: "30px",
            borderRadius: "6px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
            gap: "20px",
          }}>
          <div style={{ position: "relative" }}>
            <img src={logo14}/>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "white",
                borderRadius: "50%",
                padding: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}>
            </div>
          </div>
          <div style={{ textAlign: "left" }}>
            <h3 style={{ color: "#4c6fff" }}>How to start planning</h3>
            <p style={{ fontSize: "14px", color: "#8a94a6", lineHeight: 1.6 }}>
              Quidam vocibus eum ne, erat consectetuer voluptatibus ut nam.
              Eu usu vidit tractatos, vero tractatos ius an.
            </p>
            <div style={{ marginTop: "15px", display: "flex", gap: "15px" }}>
              <button
                style={{
                  background: "#c7d7ff",
                  color: "#2d5bff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}>Read now</button>
              <span style={{ fontSize: "13px", color: "#8a94a6" }}>Add to your bookmarks</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #4f6df5, #6a82fb)",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          width: 160,
          height: 80,
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 80,
          width: 200,
          height: 100,
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          right: 60,
          width: 160,
          height: 80,
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 40,
          width: 200,
          height: 100,
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          textAlign: "center",
          color: "white",
          maxWidth: 600,
          padding: "0 20px",
        }}
      >
        <p
          style={{
            fontSize: 12,
            letterSpacing: 2,
            opacity: 0.8,
          }}
        >
          PLAN YOUR LIFE
        </p>
        <h1
          style={{
            fontSize: 48,
            marginTop: 20,
            fontWeight: "bold",
          }}
        >
          Get <span style={{ fontWeight: 300 }}>started</span> now
        </h1>
        <p
          style={{
            marginTop: 20,
            fontSize: 14,
            opacity: 0.85,
            lineHeight: 1.6,
          }}
        >
          Brute laoreet efficiendi id his, ea illum nonumes luptatum pro. Usu atqui laudem an,
          insolens gubergren similique est cu. Et vel modus congue vituperata.
        </p>
        <div
          style={{
            marginTop: 30,
            display: "flex",
            justifyContent: "center",
            gap: 15,
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              background: "white",
              color: "#4f6df5",
              padding: "10px 20px",
              borderRadius: 6,
              border: "none",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}>View pricing</button>
          <button
            style={{
              background: "transparent",
              color: "white",
              padding: "10px 20px",
              borderRadius: 6,
              border: "1px solid white",
              cursor: "pointer",
            }}>Read documentation</button>
        </div>
      </div>
    </div>
    </>
  )
}