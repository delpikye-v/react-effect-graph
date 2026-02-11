# 🕸 react-effect-graph-z

[![NPM](https://img.shields.io/npm/v/react-effect-graph-z.svg)](https://www.npmjs.com/package/react-effect-graph-z) ![Downloads](https://img.shields.io/npm/dt/react-effect-graph-z.svg)

<a href="https://codesandbox.io/p/sandbox/c5vqpj" target="_blank">LIVE EXAMPLE</a>

---

Minimal condition-driven effect orchestration for React.   
No dependency arrays.  
No manual abort.  
No hidden tracking.  

> **Stop Thinking in Dependency Arrays.**

---

## Why react-effect-graph-z?

- 🧠 Declarative conditional effects
- ⚡ No dependency array management
- 🔁 Automatic cleanup & abort for async
- 🎯 when & whenChanged primitives
- 📦 Zero dependency, tiny runtime
- 🔒 React 18 + StrictMode safe

---

## Mental Model

```
condition
   ↓
transition detected
   ↓
effect runs
   ↓
cleanup / abort
```

No dependency array diffing.   
No implicit dependency tracking.   

---

## Installation

```bash
npm install react-effect-graph-z
```

---

## Usage Example (Sync)

```ts
import { useEffectGraph } from "react-effect-graph-z"

useEffectGraph(g =>
  g
    .when(() => visible)
    .run(() => {
      console.log("visible became true")
    })
)

```

Replaces typical dependency-array effects like:

```ts
useEffect(() => {
  if (visible) {
    console.log("visible became true")
  }
}, [visible])
```

But without dependency arrays.

---

## Async Safe (auto abort)

```ts
useEffectGraph(g =>
  g
    .when(() => userId != null)
    .run(async (signal) => {
      const res = await fetch(`/api/user/${userId}`, {
        signal
      })

      const data = await res.json()
      console.log(data)

      return () => {
        console.log("cleanup")
      }
    })
)

```

- signal is automatically scoped per transition.

<b>What happens automatically:</b>

- 🔄 Abort when condition flips
- 🔁 Abort when selector changes
- 🧹 Abort on unmount
- 🛡 Safe in React 18 StrictMode
- No manual AbortController needed.

---

## once()

```ts
useEffectGraph(g =>
  g
    .when(() => ready)
    .once()
    .run(() => {
      console.log("runs only once")
    })
)

```

Runs only the first time condition becomes true.

---

## Comparison Section

| Feature / Tool                    | react-effect-graph-z | useEffect | useLayoutEffect | React Query  |
| --------------------------------- | -------------------- | --------- | --------------- | ------------ |
| Dependency arrays required        | ❌                    | ✅        | ✅              | ❌           |
| Condition-based trigger primitive | ✅                    | ❌ manual | ❌ manual       | ❌           |
| Async abort built-in              | ✅                    | ❌ manual | ❌ manual       | ✅           |
| Automatic cleanup wiring          | ✅                    | ⚠️ manual | ⚠️ manual       | ✅           |
| Data fetching abstraction         | ❌                    | ❌        | ❌              | ✅           |
| Scheduler / caching layer         | ❌                    | ❌        | ❌              | ✅           |
| Minimal runtime overhead          | ✅                    | ✅        | ✅              | ❌           |
| Declarative transition model      | ✅                    | ❌        | ❌              | ❌           |

---

## Why Not Just useEffect?

Because this:

```ts
useEffect(() => {
  if (!userId) return

  const controller = new AbortController()

  fetch(`/api/${userId}`, { signal: controller.signal })

  return () => controller.abort()
}, [userId])

```

Becomes this:
```ts
useEffectGraph(g =>
  g
    .when(() => userId != null)
    .run(async (signal) => {
      await fetch(`/api/${userId}`, { signal })
    })
)

```
- No dependency array.
- No manual abort wiring.
- No nested condition logic.

---

## Philosophy

- Effects should be driven by explicit conditions
- Async should be safe by default
- Cleanup should be automatic
- Runtime should be minimal

> Explicit. Tiny. No magic.

---

## StrictMode

- Safe under React 18 double-invocation
- Cleanup always runs before re-execution
- Async effects are never duplicated

---

## Positioning

react-effect-graph-z is not a data fetching library.

- It is a transition-based orchestration layer
- that sits above useEffect
- and below data frameworks.

---

## License

MIT
