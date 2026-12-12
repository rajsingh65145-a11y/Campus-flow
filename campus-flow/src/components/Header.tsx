import{
    Search,
    Bell,
    UserRound
} from "lucide-react"
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <div className="header-welcome">
        <h2>welcome Back raj!</h2>
        <p>Here's what's happing today</p>
      </div>
      <div className="header-search">
        <Search/>
        <input type="text"  placeholder="search what you want"/>
      </div>
      <div className="header-profile">
        <Bell/>
        <UserRound/>
      </div>
    </div>
  )
}

export default Header
