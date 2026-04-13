import { createElement as h } from 'react'

function App() {
    return h(
        'div',
        null,
        h("h1", { onClick: () => console.log('ohlala') }, "Hello Vy, you're awesome!"),
        h("p", null, "This is a SSG")
    )
}

export default App