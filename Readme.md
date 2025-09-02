JSX

1. JSX stands for JavaScript XML.
   JSX allows us to write HTML inside JavaScript
   JSX is not HTML, it is HTML like syntax

2. JSX ≠ React (they’re different things). JSX is just syntax, React is a library.

3. Browsers/JS engines cannot understand JSX directly because it’s not plain JavaScript.

4. Babel is a JavaScript compiler and a transpiler.

5. Babel takes JSX code and converts to React.createElement => React Element(JS Object) => HTML element(render)

#Babel documentation : https://babeljs.io/

Types of React Components

1. Functional Components
2. Class Based Components

Functional Components
It is a function which return JSX.
It is a function which returns React Element.

component composition
Component inside a component is called component composition

what is the difference between React element and React Component?

we can write javascript inside JSX using {}.
JSX prevent cross site scripting attacks.It sanitize the data.whatever we pass inside curly braces , it sanitize every data and prevent from malicious attack.

what are Props?
Props stands for properties
Props are the arguments passed to a React component via HTML attributes.
React Props are like javaScript function arguments and attributes in HTML

parcel -HMR -quickly refreshing our page - development experience becomes faster

Two types of import/export

1. default export/import
   default export Component;
   import Component from "path"

2. named export/import
   export const Component;
   import {Component} from "path"

   when we need to export different componenets we use named export/import

whenever we have react app , we have two layer, UI layer and data layer
UI will display what is being sent by data layer

what are Hooks?
Hooks are normal JS utility functions.

Types of Hooks

1. useState()
2. useEffect()

what is useState()?
"useState is a React hook that gives us a special variable called state. A normal variable changes only in memeory and doesnot update the UI.
But when we change a state variable, React re-renders the component and updates the UI also. So state keeps data and UI in sync."

Example (agar interviewer puchhe):
"Like if I filter restaurants with rating above 4, using a normal variable only the data changes, but screen still shows old list. With state, React rerender the component which will update the screen.

React is proficinet at DOM operation.

- Never create state variable inside if else ,loop , functions
- always create state variable at the top in component
-state variables are meant to be created inside the functional component on the top level to avoid inconsistencies in the project

what is the difference between actual DOM and virtual DOM?
Ans) Actual DOM
a) Actual DOM is the real UI in the Browser.
b) Actual DOM is what you see in browser developer tools (real HTML nodes <p> <div> , <img/>)
c) It is slow to update because even a small change may cause the browser/JavaScript to re-render the whole page or a large portion of it.

     Virtual DOM :
     a) virtual DOM is the representation of the actual DOM created by React as a JavaScript Object.
     b) If you console.log a React element, you will see a JavaScript object — that’s the Virtual DOM.
    c) It makes updates faster because React only updates the changed parts in the actual DOM after comparing new virtual DOM and previous virtual DOM.

what is Diff algorithm?
"Diff algorithm finds out the difference between the new Virtual DOM and the previous Virtual DOM so React can update only the changed parts in the Actual DOM without reloading the whole page

what is Reconcillation alogorithm or react fiber?
When a state variable update , React creates a new Virtual DOM and trigger the diff algorithm which finds out the difference between updated virtual DOM and previous Virtual DOM then rerender the component and updates the UI without reloading the whole page.React keeps UI in sync with datalayer. React Fiber is the new reconciliation process to efficiently manipulating the DOM.

why React is Fast?
we uses Parcel which makes our React app fast.
Babel converts JSX to react.create element
React do efficient DOM manipulation because it has virtual DOM. It uses diff algorithm to finds out the difference between virtual DOM,updates the UI by rerendering the component.
React do efficient DOM manipulation because it has virtual DOM.

what is incremental rendering?

what is rendering and rerendering the UI in context of React?
Rendering means build the UI for the first time and re-rendering means updating the UI.
useState → is used to render a component for the first time and re-render it whenever the state variable changes

what is rendering in context of loading?
Loading means making a network call to fetch data or resources from the server. Once the data is received, the browser renders it on the screen, meaning it displays the data in the UI.

Monolith
In the same project having API code , UI code , Auth , DB , SMS . means everything is in same project
in Monolith architecture.
Problem :

1. all developers (front and backend) work on same project and on same repository
2. if one language is chosen i.e java so whole project
   will be using only java

Microservices
In Micrioservices
UI - different microservice(separate project)
Auth - different micrioservice(separate project)
Backend - different microservice(separate project)
Email - different microservice(separate project)
These are many microservices which connect with each depending on usecase.
These is known as separation of concern and follow a
single responsibility principle(SPA) where each and every service has its own job , no one is interfaring
with it.
here frontend can choose any techstack
backend choose python , javascript/java

what is config driven UI?

why using index as keysis not recommeded way?
react need keys to uniquely identify items

Explore the world

How React connect to different microservice i.e.
How will React application will make a backend API call and fetch the data.

There are 2 ways

1. Load -> API -> render
   when page loads , we made an API call and when data
   comes back so we will render it on the page
   or

2. Load -> render -> API -> render : Better UX
   As soon as page loads,we will quickly render the skelton(UI shimmer) then make an API call and as soon as data comes from backend we will render tha data on the page.

3. what is usecase of useEffect?
   Ans) useEffect(callback,[]);
   useeffect will be called only after rendering the component
   👉 Load → render (shimmer UI) → API call (inside useEffect) → render (with data)
   We use useEffect for API calls because it runs only after the first render. This allows us to show shimmer UI first, and then make the API call without blocking the initial render.

what is the role of dependency array in useEffect?
If no dependency array so useEffect is called on every render.
If dependency array is empty , useEffect is called on intial render and just once
if dependency array is [btn] , useEffect called when btn is updated

4. what are CORS?
   Ans) CORS plugin bypass the cors issue

5. what is shimmer UI?
   Ans) Better UX
   Idea of shimmer ui is we want to show something to the user quickly as soon as the page loads.
   we have made a fake impression that card is coming

6. what is condition rendering?
   Ans) Rendering on the basis of condition is called condition rendering.
   when we load the page first page is rendered which show user fake experience called shimmer UI
   then we made an API call using useEffect , as soon as data comes back data will be rendered on the screen.This is called condition rendering.


Routing

1) we will install the npm Library -> react-router-dom for routing
command -> npm i react-router-dom

2) import {createBrowserRouter} from 'react-router-dom'
It will create a routing configuration for us

3) const appRouter = createBrowserRouter([{},{}]);
Now we need to provide this routing configuration to render it 

we will import RouterProvider:it provide routing conf to our app

import outlet from react-router-dom 
This outlet will fill the with component according to the route <outlet>

we use Link(react-router-dom) for navigation(to navigate from one route to different route)
Note : not to use anchor tag because it will refresh whole page
use Link ,page will not refresh 


SPA
React is called a Single Page Application library because it never refreshes the whole page on state or route change.Only components are getting interchanged where changes occured via client side routing.This is possible due to the virtual DOM,React reconciliation(diffing) algorithm along with the react fiber architecture which efficiently updates only the required part of the UI without reloading the whole page.

Types of Routing

1) client side routing
2) server side routing

Dynamic routing

Every restaurant have its own id that uniquely identify it.
our route will be unique whenever we have new restauarnt

https://www.swiggy.com/city/noida-1/pizza-hut-logix-mall-golf-course-rest53789

https://www.swiggy.com/city/noida-1/kfc-sector-32-wave-mall-rest774109

https://www.swiggy.com/city/noida-1/burger-king-sector-38-rest21239

https://www.swiggy.com/city/noida-1/chinese-wok-c-block-sector-18-rest553371


useState


useRef
const refarr = useRef([]);
console.log(refarr); // {current:[]}
console.log(refarr.current);  // []

useRef returns an object

We use useRef where we want to change the value but we don’t want the component to re-render." ✅
basically it holds the value(reference) without update the UI(rerender the component)



npm run dev -- --port 1234
















don't u know that
u should learn these nitty gritty things from google
