import {Component} from 'react'
import Header from '../Header'
import CategoryTabs from '../CategoryTabs'
import DishItem from '../DishItem'
import './index.css'

class Restaurant extends Component {
  state = {
    menuList: [],
    activeCategoryId: '',
    cartItems: {},
    cartCount: 0,
    isLoading: true,
  }

  componentDidMount() {
    this.getMenu()
  }

  getMenu = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()

    const updatedData = data[0].table_menu_list.map(category => ({
      menuCategory: category.menu_category,
      menuCategoryId: category.menu_category_id,
      dishes: category.category_dishes.map(dish => ({
        dishId: dish.dish_id,
        dishName: dish.dish_name,
        dishPrice: dish.dish_price,
        dishDescription: dish.dish_description,
        dishCalories: dish.dish_calories,
        dishImage: dish.dish_image,
        dishAvailability: dish.dish_Availability,
        addonCat: dish.addonCat,
        dishType: dish.dish_Type,
      })),
    }))

    this.setState({
      menuList: updatedData,
      activeCategoryId: updatedData[0].menuCategoryId,
      isLoading: false,
    })
  }

  changeCategory = id => {
    this.setState({activeCategoryId: id})
  }

  onAdd = id => {
    this.setState(prev => ({
      cartItems: {
        ...prev.cartItems,
        [id]: (prev.cartItems[id] || 0) + 1,
      },
      cartCount: prev.cartCount + 1,
    }))
  }

  onRemove = id => {
    this.setState(prev => {
      if (!prev.cartItems[id]) return null

      return {
        cartItems: {
          ...prev.cartItems,
          [id]: prev.cartItems[id] - 1,
        },
        cartCount: prev.cartCount - 1,
      }
    })
  }

  render() {
    const {
      menuList,
      activeCategoryId,
      cartItems,
      cartCount,
      isLoading,
    } = this.state

    if (isLoading) {
      return <p className="loader">Loading...</p>
    }

    const activeList = menuList.find(
      each => each.menuCategoryId === activeCategoryId,
    )

    return (
      <div className="restaurant-container">
        <Header cartCount={cartCount} />

        <CategoryTabs
          menuList={menuList}
          activeCategoryId={activeCategoryId}
          changeCategory={this.changeCategory}
        />

        <ul className="dish-list">
          {activeList?.dishes.map(dish => (
            <DishItem
              key={dish.dishId}
              dish={dish}
              count={cartItems[dish.dishId] || 0}
              onAdd={this.onAdd}
              onRemove={this.onRemove}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default Restaurant
