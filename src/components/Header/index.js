import './index.css'

const Header = ({cartCount}) => (
  <div className="header">
    <h1 className="title">UNI Resto Cafe</h1>

    <div className="orders">
      <p>My Orders</p>
      <div className="cart-count">{cartCount}</div>
    </div>
  </div>
)

export default Header
