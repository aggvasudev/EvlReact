

async function getData(){
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await x.json()
    console.log(data)
    return 455
    // .then(response => response.json())
    // .then(json => console.log(json))

}

async function main(){
    let data = await getData()
    console.log(data)

}

main()