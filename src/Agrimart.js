import React,{Component} from "react";
import './Agrimart.css';
export class Agrimart extends Component{
    constructor(){
        super();
        this.state={
            visible:false,
            currentpage:"home",
        }
    }
    submited(){
        this.setState({
            visible:true
        })
    }
    navigateTo(page){
        this.setState({
            currentpage:page,
        })
    }

    renderContent(){
        switch(this.state.currentpage){
            case "home":
  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome to Mana Agrimart</h2>
      <p>Your trusted partner for all agricultural needs!</p>

      <h3>Our Products:</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <img
            src="https://5.imimg.com/data5/SELLER/Default/2023/5/311041616/HG/AT/MT/183295891/nagarjuna-urea-50kg-500x500.webp" // Replace with real product image URL
            alt="Fertilizers"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          
          <h4>Fertilizers</h4>
          <p>High-quality organic fertilizers.</p>
        
        </div>

        <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <img
            src="https://assets.tractorjunction.com/tractor-junction/blog/2022/09/Types-of-Organic-Pesticides-or-Bio-Pesticides.jpg" // Replace with real product image URL
            alt="Pesticides"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h4>Pesticides</h4>
          <p>Effective crop protection solutions.</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <img
            src="https://kheduthelplinegujarat.com/wp-content/uploads/2022/03/Sumo-pump-2.jpg" // Replace with real product image URL
            alt="Machinery"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h4>Machinery</h4>
          <p>Modern farming equipment and tools.</p>
        </div>
      </div>
    </div>
  );

                
            case "about":
                return(
                    <div>
                        <h2>About us</h2>
                        <p>Mana Agrimart is dedicated to providing quality agricultural products directly to farmers at affordable prices.</p>
                    </div>
                    );
            case "services":
                return(
                    <div>
                        <h2>Our services</h2>
                        <ul>
                            <li>Fertilizer distribution</li>
                            <li>Pesticides distribution</li>
                            <li>Farming tools and machinery</li>
                            <li>Expert agricultural consultancy</li>
                        </ul>
                    </div>
                )
                case "contact":
                    return (
                      <div>
                        <h2>Contact Us</h2>
                        <p>Email: manaagrimart@gmail.com</p>
                        <p>+91 9807654321</p>
                        <div style={{ marginTop: "20px" }}>
                          <h3>Our Location:</h3>
                          <iframe
                            title="Mana Agrimart Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d226.15576588242567!2d78.59585032948969!3d17.418882828268934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9ff0badb1d0d%3A0xa2086fd2753a89b2!2sGreen%20city%20colony%20community%20hall!5e1!3m2!1sen!2sin!4v1745368697571!5m2!1sen!2sin"
                            width="100%"
                            height="300"
                            style={{ border: "0" }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        </div>
                      </div>
                    );
                  

        }
    }
    render(){
        if(!this.state.visible){
        return(<div>
            <h1>Mana Agrimart</h1>
            <label>Username</label>
            <input type="text" placeholder="enter username" required></input>
            <label>Password</label>
            <input type="password" placeholder="enter password" required></input>
            <button onClick={()=>this.submited()}>Submit</button>
        </div>)}
        else{
            return(<div>
        <header>
        <div className="title"><h1>
            Welcome to my Agrimart</h1>
        </div>
        <nav>
            <ul>

                <li><button onClick={()=>this.navigateTo("home")}>Home</button></li>
                <li><button onClick={()=>this.navigateTo("about")}>About</button></li>
                <li><button onClick={()=>this.navigateTo("services")}>Services</button></li>
                <li><button onClick={()=>this.navigateTo("contact")}>Contact</button></li>
            </ul>
        </nav>
    </header>
    <head>
  ...
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
  />
  ...
  
</head>


    <div className="container"> {this.renderContent()}</div>
    
    
    <footer>
        Copyright &copy; 2025 all rights reserved
        
    </footer>

    <footer>
    <p>Follow us on:</p>
  <a href="https://www.instagram.com/yourprofile" target="_blank"><i class="fab fa-instagram fa-2x"></i></a> |
  <a href="https://www.facebook.com/yourprofile" target="_blank">  <i className="fab fa-facebook"></i></a>
 
    </footer>
            </div>)
            
        }
    }

}
