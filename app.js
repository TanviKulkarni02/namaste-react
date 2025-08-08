

// ReactElement(creates object) => HTML(browser understands)

// if we want to create this same html structure in react then -
// we can create an element and create another element inside it


// <div id="parent">
//    <div id="child">
//       <h1>I am an H1 tag</h1>
//    </div> 
//</div>

const parent = React.createElement( "div" , {id:"parent"}, 
    React.createElement("div" , {id:"child"} , 
        [React.createElement("h1",{} , "Hi i am an H1 tag"), 
            React.createElement("h2", {} , "Hi i am an H2 tag")]));
//the third element will be - what we want to put inside that div                                      // this is an array of children, when we want more than 1 child



// <div id="parent">
//    <div id="child">
//       <h1>I am an H1 tag</h1>
//    </div> 

//     <div id="child">
//              <h1>I am an H1 tag</h1>
//          </div>
// </div>


const parent2 = React.createElement("div" , {id : "parent"} , 
    [React.createElement("div" , {id:"child"} , 
        [React.createElement("h1",{} , "Hi i am an H1 tag"), 
            React.createElement("h2", {} , "Hi i am an H2 tag")]) ,
        
    React.createElement("div" , {id:"child"} , 
        [React.createElement("h1",{} , "Hi i am an H1 tag"), 
            React.createElement("h2", {} , "Hi i am an H2 tag")])]
);




const heading = React.createElement(  // this react element - heading isa normal javascript object
    "h1",
    {id:"heading"},
    "hello world from react!"
);

// console.log(parent);
console.log(parent2);
            
const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);
// root.render(parent2); // here react elements are converted into HTML and puts itself on the DOM
root.render(parent2); // here react elements are converted into HTML and puts itself on the DOM

// ReactDOM.render() - Its primary function is to render React elements into the browser's DOM.