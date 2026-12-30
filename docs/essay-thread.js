// Continue the printed lines in the space between the essay covers.
const ns = 'http://www.w3.org/2000/svg'
for (const grid of document.querySelectorAll('.entries')) {
  const images = [...grid.querySelectorAll('.cover img')]
  if (images.length < 2) continue
  const layer = document.createElementNS(ns, 'svg')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;fill:none;stroke:var(--blue);stroke-linecap:round'
  grid.style.position = 'relative'
  grid.append(layer)

  function draw() {
    const box = grid.getBoundingClientRect()
    const cards = images.filter(img => img.getClientRects().length).map(img => {
      const r = img.getBoundingClientRect()
      return { x:r.left-box.left, y:r.top-box.top, w:r.width, h:r.height,
        name:img.src.split('/').pop().replace(/(-small)?\.webp$/, '') }
    })
    layer.replaceChildren()
    layer.setAttribute('stroke-width', Math.max(1.15, Math.min(2, box.width * .0016)))
    const margin = Math.min(54, box.left * .78, (document.documentElement.clientWidth-box.right)*.78)
    for (let i=1; i<cards.length; i++) {
      const a = cards[i-1], b = cards[i]
      const row = Math.abs(a.y-b.y)<1
      const stacked = !row && Math.abs(a.x-b.x)<1
      const left = stacked && i%2===0
      const edge = left ? 0 : 1
      const path = document.createElementNS(ns, 'path')
      let d
      if (a.name==='the-unfinished-afternoon' && b.name==='the-perch') {
        const x=a.x+a.w*.858, y=a.y+a.h*.33
        const end=b.x+b.w*.411, foot=b.y+b.h*.653
        if (row) {
          const mid=(a.x+a.w+b.x)/2
          d=`M${x} ${y} C${x+a.w*.09} ${y-12} ${mid-10} ${y+16} ${mid} ${y+a.h*.15}
             S${end-b.w*.19} ${foot+35} ${end} ${foot}`
        } else {
          const side=box.width+margin
          d=`M${x} ${y} C${x+a.w*.13} ${y-14} ${side} ${y+5} ${side} ${y+65}
             C${side} ${y+120} ${box.width+margin*.42} ${b.y} ${side} ${b.y+32}
             Q${side} ${b.y+b.h*.29} ${box.width} ${b.y+b.h*.3555}`
        }
      } else {
        const start=a.x+a.w*edge, y=a.y+a.h*.3555
        const end=b.x+b.w*(row||!stacked ? 0 : edge), z=b.y+b.h*.3195
        if (row) {
          const gap=end-start
          d=`M${start} ${y} C${start+gap*.35} ${y-gap*.17} ${end-gap*.35} ${z} ${end} ${z}`
        } else if (stacked) {
          const side=left ? -margin : box.width+margin
          const bird=left && a.name==='the-perch'
          const sx=bird ? a.w*.411 : start, sy=bird ? a.y+a.h*.653 : y
          d=`M${sx} ${sy} C${bird?sx-a.w*.22:side} ${sy+36} ${side} ${sy-8} ${side} ${sy+65}
             C${side} ${sy+130} ${(side+start)/2} ${z-75} ${side} ${z-38}
             Q${side} ${z} ${end} ${z}`
        } else {
          const right=box.width+margin, turn=b.y-30, mid=box.width*.5
          d=`M${start} ${y} Q${right} ${y-margin*.5} ${right} ${y+55}
             C${right} ${y+135} ${box.width+margin*.45} ${turn-95} ${right} ${turn-54}
             C${right+margin*.15} ${turn-28} ${right-20} ${turn} ${right-78} ${turn}
             C${mid} ${turn-33} ${mid} ${turn+33} 45 ${turn}
             C${-margin} ${turn-6} ${-margin} ${turn+15} ${-margin} ${turn+48}
             C${-margin} ${z-26} ${-margin} ${z} 0 ${z}`
        }
      }
      path.setAttribute('d', d)
      layer.append(path)
    }
  }
  const observer = new ResizeObserver(draw)
  observer.observe(grid)
  images.forEach(img => observer.observe(img))
  new MutationObserver(draw).observe(grid, {subtree:true, attributes:true, attributeFilter:['hidden']})
  window.addEventListener('resize', draw)
  draw()
}
