export function reveal(node, options = {}) {
  const delay = options.delay || 0

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setTimeout(() => node.classList.add('in-view'), delay)
          observer.unobserve(node)
        }
      }
    },
    { threshold: 0.15 }
  )

  observer.observe(node)

  return {
    destroy() {
      observer.disconnect()
    },
  }
}
