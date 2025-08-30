JSX
1) JSX stands for JavaScript XML.
   JSX allows us to write HTML inside JavaScript
   JSX is not HTML, it is HTML like syntax

2) JSX ≠ React (they’re different things). JSX is just syntax, React is a library.

3) Browsers/JS engines cannot understand JSX directly because it’s not plain JavaScript.

4) Babel is a JavaScript compiler and a transpiler.

5) Babel takes JSX code and converts to React.createElement => React Element(JS Object) => HTML element(render)

#Babel documentation : https://babeljs.io/

Types of React Components

1) Functional Components
2) Class Based Components

Functional Components
It is a function which return JSX.
It is a function which returns React Element.

component composition
Component inside a component is called component composition

what is the difference betwwen React element and React Component?

we can write javascript inside JSX using {}.
JSX prevent cross site scripting attacks.It sanitize the data.whatever we pass inside curly braces , it sanitize every data and prevent from malicious attack.

what are Props?
Props stands for properties
Props are the arguments passed to a React component via HTML attributes.
React Props are like javaScript function arguments and attributes in HTML

parcel -HMR -quickly refreshing our page - development experience becomes faster

Two types of import/export

1) default export/import
   default export Component;
   import Component from "path"


2) named export/import
   export const Component;
   import {Component} from "path"

   when we need to export different componenets we use named export/import

whenever we have react app , we have two layer, UI layer and data layer
UI will display what is being sent by data layer

what are Hooks?
Hooks are normal JS utility functions.

Types of Hooks
1) useState()
2) useEffect()

what is useState()?
"useState is a React hook that gives us a special variable called state. A normal variable changes only in memeory and doesnot update the UI.
But when we change a state variable, React re-renders the component and updates the UI also. So state keeps data and UI in sync."

Example (agar interviewer puchhe):
"Like if I filter restaurants with rating above 4, using a normal variable only the data changes, but screen still shows old list. With state, React rerender the component which will update the screen.

React is proficinet at DOM operation.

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
When a state variable update , React creates a new Virtual DOM and trigger the diff algorithm which finds out the difference between updated virtual DOM and previous Virtual DOM then rerender the component and updates the UI without reloading the whole page.React keeps UI in sync with datalayer. React Fiber is the new reconciliation engine that makes this process faster and more efficient.

why React is Fast?
we uses Parcel which makes our React app fast.
Babel converts JSX to react.create element 
React do efficient DOM manipulation because it has virtual DOM. It uses diff algorithm to finds out the difference between virtual DOM,updates the UI by rerendering the component.
React do efficient DOM manipulation because it has virtual DOM.

what is incremental rendering?
