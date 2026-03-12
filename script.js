function searchRecipe () {
    let meal = document.getElementById('searchInput').value;


    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`)
    .then(response => response.json())
    .then(data => {
        let recipesContainer = document.getElementById('recipes');
        recipesContainer.innerHTML = '';

        data.meals.forEach(meal => {
            let card =  `
            <div class="card">
            <img src="${meal.strMealThumb}" alt="">
            <h3>${meal.strMeal}</h3>
            <p>${meal.strArea}</p>
            </div>`

            recipesContainer.innerHTML += card

            document.getElementById('searchInput').value = '';
        })
    })
}