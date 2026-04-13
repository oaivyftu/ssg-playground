import { createElement as h } from 'react'

function App() {
    return h(
        'div',
        null,
        h("h1", null, "Hello Vy, you're awesome!"),
        h("p", null, "This is a SSG")
    )
}

export default App