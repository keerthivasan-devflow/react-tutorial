## Part 1

## Requirements Gathering | Project Planning

- Header
  - Logo
  - Navigation Menu
- Body
  - Search Bar
  - Restaurant Card
- Footer
  - Copyright Info
  - Social Links

## Components

- Header Component
  - Logo Component
  - Navbar Component
- Body Component
  - Search Bar Component
  - Restaurant Component
  - Restaurant Card Component
- Footer Component
  - Internal Links Component
  - Social Links Component
  - Copyright Component

## Part 2

## Props | De-structuring Props (2 ways)

- Props are usually passed to a component to render dynamic data. (Like passing arguments to a function)
- Props are generally objects in React but these props are immutable.

**Example: What is the issue with the following approach?**
Approach 1:

```jsx
<RestaurantCard restaurant="Kritunga Biryani" cuisines=[...] averageRating="..."/>
<RestaurantCard restaurant="Paradise Biryani" cuisines=[...] averageRating="..."/>
<RestaurantCard restaurant="Meghna Foods" cuisines=[...] averageRating="..."/>
<RestaurantCard restaurant="Buhrai Restaurant" cuisines=[...] averageRating="..."/>
```

Approach 2:

```jsx
<RestaurantCard restaurants={restaurants.data.cards[4].card.card.gridElements.infoWithStyle.restaurants[0]} />
<RestaurantCard restaurants={restaurants.data.cards[4].card.card.gridElements.infoWithStyle.restaurants[1]} />
<RestaurantCard restaurants={restaurants.data.cards[4].card.card.gridElements.infoWithStyle.restaurants[2]} />
```

- Boilerplate code
- Duplicating a component with props.
- Create a JSON file, pass it as a prop, and render it using indexing.
- Use the array.map() method to simplify the process.
