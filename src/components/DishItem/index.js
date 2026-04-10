import './index.css'

const DishItem = ({dish, count, onAdd, onRemove}) => {
  const {
    dishId,
    dishName,
    dishPrice,
    dishDescription,
    dishCalories,
    dishAvailability,
    addonCat,
    dishImage,
    dishType,
  } = dish

  return (
    <li className="dish-item">
      <div className="dish-left">
        <div className="veg-box">
          <div className={`veg-dot ${dishType === 2 ? 'veg' : 'non-veg'}`} />
        </div>

        <h3>{dishName}</h3>
        <p>SAR {dishPrice}</p>
        <p>{dishDescription}</p>
        <p className="calories">{dishCalories} calories</p>

        {dishAvailability ? (
          <div className="counter">
            <button type="button" onClick={() => onRemove(dishId)}>
              -
            </button>
            <span>{count}</span>
            <button type="button" onClick={() => onAdd(dishId)}>
              +
            </button>
          </div>
        ) : (
          <p className="not-available">Not available</p>
        )}

        {addonCat.length > 0 && (
          <p className="custom">Customizations available</p>
        )}
      </div>

      <div className="dish-right">
        <img src={dishImage} alt={dishName} />
      </div>
    </li>
  )
}

export default DishItem
