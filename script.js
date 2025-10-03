const heading = React.createElement("h2", 
    {id:'heading'} //This {} is where we pass attributes
    , "Hello world"
);

//creating a nested Loop
const div  = React.createElement('h1',{id: "parent"},
    [

        React.createElement('h2',{id:'child'},"I am child"),
        React.createElement('h3',{id:'child'},"I am child")
    ] //we are making Array so we can pass as many sibling as we want
)

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(div); //This render method is taking this object and converting into h2 tag.

console.log(heading) //This would return an object
console.log(root)