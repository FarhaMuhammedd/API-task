let searchMeal = document.getElementById('searchItem');
let meals = [];
getMeal('mushrooms');
function getMeal(food){
    let myHttp = new XMLHttpRequest () //1
    myHttp.open('GET', `https://forkify-api.herokuapp.com/api/search?q=${food}`)   //2
    myHttp.send(); //3
    myHttp.responseType = 'json' //4
    myHttp.addEventListener('load', function(){
        if (myHttp.status >= 200 && myHttp.status < 300) {
            meals = myHttp.response.recipes;
            searchMeal.classList.remove('is-invalid');
            // document.getElementById('errorMessage').classList.add('d-none');
            // console.log(meals);
            displayMeal();
        }
        else {
            // let errorMsg = myHttp.response;
            // document.getElementById('errorMessage').innerHTML = errorMsg.error;
            // document.getElementById('errorMessage').classList.remove('d-none');
            searchMeal.classList.add('is-invalid');
        }
        }  
    )
    
}
function displayMeal() {
    let box = '';
    for (let i = 0; i < meals.length; i++) {
        box += `
                <div class="col-md-3">
                    <div class="inner shadow-lg rounded my-3">
                        <img class="w-100" src="${meals[i].image_url}" alt="${meals[i].title}">
                        <h3 class="p-3">${meals[i].title.split(' ' , 2).join(' ')}</h3>
                    </div>
                </div>
        `
    }
    document.getElementById('rowData').innerHTML = box;
}
searchMeal.addEventListener('input' , function(){
    // console.log('hello');
    getMeal(searchMeal.value)
})
