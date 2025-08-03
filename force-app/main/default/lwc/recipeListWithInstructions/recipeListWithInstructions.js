import { LightningElement, api } from 'lwc';
import getRecipe from '@salesforce/apex/RecipeController.getRecipe';

export default class RecipeListWithInstructions extends LightningElement {

    @api image;
    @api title;
    @api summary;
    @api time;
    @api recipeId;
    @api analyzedInstructions;
    @api ingredients = [];
    message;
    dishList;
    dietList;

    @api
    set dishTypes(data){
        this.dishList = data && data.join();
    }
    get dishTypes(){
        return this.dishList;
    }
    
    @api
    set diets(data){
        this.dietList = data && data.join();
    }
    get diets(){
        return this.dietList;
    }
    get hasDetails(){
        return this.summary ? true:false;
    }

    fetchRecipe(){
        console.log("this.recipeId", this.recipeId);
        getRecipe({recipeId: this.recipeId})
        .then((data) => {
            const recipe = JSON.parse(data);
            console.log("data",data);
            console.log("recipe", recipe);

            if(recipe){
            this.image = recipe.image;
            this.time = recipe.readyInMinutes;
            this.summary = recipe.summary;
            
            this.dishList = recipe.dishTypes && recipe.dishTypes.join();
            this.dietList = recipe.diets && recipe.diets.join();

            const ingredients = recipe.extendedIngredients.map(ingredient => {
                return`${ingredient.amount} ${ingredient.unit} ${ingredient.name}`;
            });

            this.ingredients = ingredients;

            if(recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0){
                this.analyzedInstructions = recipe.analyzedInstructions;
            }
            else {
                this.message = 'No directions are available for this recipe';
            }
            }
            })

        .catch((error) => {
            console.error("error :",error.message);
        });
    }
}
