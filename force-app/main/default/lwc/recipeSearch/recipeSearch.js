import { LightningElement } from 'lwc';
import recipeSearchLogo from '@salesforce/resourceUrl/recipeSearchLogo';
import getRandomRecipe from '@salesforce/apex/RecipeController.getRandomRecipe';
import getRecipeByIngredients from '@salesforce/apex/RecipeController.getRecipeByIngredients';

export default class RecipeSearch extends LightningElement {

recipeSearchLogo = recipeSearchLogo;
exploreRecipe = false;
welcomeContent = "Welcome to our Recipe Search Website!";
exploreContent1 = "Explore a world of culinary delights right at your fingertips! Whether you're a seasoned chef or just starting your cooking journey.";
exploreContent2 = "Our Recipe Search Website is your go-to destination for delicious recipes.";
ingredients ='';
recipes=[];

handleExploreRecipe(){
    console.log('Explore Recipes button is clicked');
    this.exploreRecipe = true;
    console.log("handleExploreRecipe");
}

fetchRecipesByIngredients(){
    console.log("fetchRecipesByIngredients");
    const ingredients = this.template.querySelector(".ingredient-input").value;

    getRecipeByIngredients({ingredients})
    .then((data) =>{
        console.log("fetchRecipesByIngredients data:", data);
        this.recipes = JSON.parse(data); 
    })
    .catch((error) =>{
        console.error("error",error);
    });
}

fetchRandomRecipe(){
    console.log("fetchRandomRecipe");
    
    getRandomRecipe()
    .then((data) =>{
        console.log("fetchRandomRecipe data:", data);
        const recipesData = JSON.parse(data);

        if(recipesData && recipesData.recipes && recipesData.recipes.length > 0){
            const recipe = recipesData.recipes[0];
            const ingredients = recipe.extendedIngredients.map(ingredient => {
                return`${ingredient.amount} ${ingredient.unit} ${ingredient.name}`;
            });
            this.ingredients = ingredients;
            this.recipes = recipesData.recipes;
            console.log("fetchRandomRecipe this.recipes: ", this.recipes);
        } else {
            console.error("No recipes found in the response");
        }
        })

    .catch((error) =>{
        console.error("error",error);
        });
    }

handleBack(){
    this.exploreRecipe = false;
    this.recipes=[];
    }
}