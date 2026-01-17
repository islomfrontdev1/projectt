fetch('https://api.gemini.com/v1/pricefeed')
.then(res => res.json())
.then(data =>{
    console.log(data);
    render(data)
})

const div = document.getElementById('coins')

function render(data=[]){
    div.innerHTML = ''

    data.forEach(c =>{
        div.innerHTML += `
            <div>
                <h2>${c.pair}</h2>
                <h3>${c.price}$</h3>
                <p>${c.percentChange24h}%</p>
            </div>
        `
    })

}