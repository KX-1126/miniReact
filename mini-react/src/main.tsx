import './style.css'
import MiniReact from './MiniReact'

// src/main.tsx
const element = (
  <div className="test">Hello Mini-React</div>
);
console.log(element);

MiniReact.render(element, document.getElementById('app') as HTMLElement);