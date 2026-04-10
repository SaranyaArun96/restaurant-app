import './index.css'

const CategoryTabs = ({menuList, activeCategoryId, changeCategory}) => (
  <ul className="tabs">
    {menuList.map(item => (
      <li key={item.menuCategoryId}>
        <button
          type="button"
          className={`tab-btn ${
            activeCategoryId === item.menuCategoryId ? 'active' : ''
          }`}
          onClick={() => changeCategory(item.menuCategoryId)}
        >
          {item.menuCategory}
        </button>
      </li>
    ))}
  </ul>
)

export default CategoryTabs
