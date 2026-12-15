import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
function prepareImage(photo: { src: string; srcSet?: string }, anonymous = true): Promise<HTMLImageElement | null> {
    const image = new Image()
    const ready = new Promise<HTMLImageElement | null>(resolve => {
        image.onload = () => {
            image.onload = image.onerror = null
            if (typeof image.decode === "function") void image.decode().then(() => resolve(image), () => resolve(null))
            else resolve(image)
        }
        image.onerror = () => {
            image.onload = image.onerror = null
            resolve(null)
        }
    })
    image.decoding = "async"
    // Select the same responsive source as the settled Paper Flex image.
    image.sizes = "100vw"
    if (anonymous) image.crossOrigin = "anonymous"
    if (photo.srcSet) image.srcset = photo.srcSet
    image.src = photo.src
    return ready.then(result => result || (anonymous ? prepareImage(photo, false) : null))
}

type ClothSpring = { stiffness: number; damping: number; mass: number }
type ClothMotion = { duration: number; swing: number; curl: number; lag: number; overshoot: number; spring?: ClothSpring }
type ClothViewport = { width: number; height: number; padX: number; padBottom: number }

function springDuration(spring: ClothSpring) {
    const frequency = Math.sqrt(spring.stiffness / spring.mass)
    const decay = spring.damping / (2 * spring.mass)
    const rate = decay > frequency
        ? frequency * frequency / (decay + Math.sqrt(decay * decay - frequency * frequency))
        : decay
    return 1000 * (7 / rate + 0.15)
}

function springAt(time: number, motion: ClothMotion) {
    if (time <= 0) return { position: 0, velocity: 0 }
    if (time >= 1) return { position: 1, velocity: 0 }
    const { stiffness, damping, mass } = motion.spring!
    const duration = motion.duration / 1000
    const seconds = time * duration
    const squaredFrequency = stiffness / mass
    const decay = damping / (2 * mass)
    const difference = squaredFrequency - decay * decay
    let displacement: number, velocity: number
    if (Math.abs(difference) < squaredFrequency * 0.000001) {
        const envelope = Math.exp(-decay * seconds)
        displacement = envelope * (1 + decay * seconds)
        velocity = squaredFrequency * seconds * envelope
    } else if (difference > 0) {
        const frequency = Math.sqrt(difference)
        const envelope = Math.exp(-decay * seconds)
        displacement = envelope * (Math.cos(frequency * seconds) + decay / frequency * Math.sin(frequency * seconds))
        velocity = squaredFrequency / frequency * envelope * Math.sin(frequency * seconds)
    } else {
        const root = Math.sqrt(-difference)
        const slow = squaredFrequency / (decay + root)
        const fast = decay + root
        const a = Math.exp(-slow * seconds), b = Math.exp(-fast * seconds)
        displacement = (fast * a - slow * b) / (fast - slow)
        velocity = squaredFrequency * (a - b) / (fast - slow)
    }
    const tail = Math.max(0, Math.min(1, (seconds - duration + 0.15) / 0.15))
    const settle = 1 - tail * tail * (3 - 2 * tail)
    return {
        position: 1 - displacement * settle,
        velocity: (velocity * settle + displacement * 6 * tail * (1 - tail) / 0.15) * duration,
    }
}

function motionAt(time: number, motion: ClothMotion) {
    return motion.spring ? springAt(time, motion) : fallAt(time, motion.overshoot)
}

function fallAt(time: number, overshoot: number) {
    if (time <= 0) return { position: 0, velocity: 0 }
    if (time >= 1) return { position: 1, velocity: 0 }
    const frequency = 7.7
    const decay = overshoot > 0 ? -Math.log(overshoot) * frequency / Math.PI : 9.5
    const t = Math.min(1, Math.max(0, (time - 0.76) / 0.24))
    const settle = 1 - t * t * (3 - 2 * t)
    const envelope = Math.exp(-decay * time)
    const wave = overshoot > 0 ? Math.cos(frequency * time) + decay / frequency * Math.sin(frequency * time)
        : 1 + decay * time
    const speed = overshoot > 0 ? (decay * decay + frequency * frequency) / frequency * Math.sin(frequency * time)
        : decay * decay * time
    return {
        position: 1 - settle * envelope * wave,
        velocity: envelope * (settle * speed + 6 * t * (1 - t) / 0.24 * wave),
    }
}

function clothVertices(
    vertices: Float32Array, columns: number, rows: number, progress: number, motion: ClothMotion, viewport: ClothViewport,
) {
    const fall = motionAt(progress, motion)
    const speedScale = 620 / Math.max(200, motion.duration)
    const speed = Math.tanh(fall.velocity * speedScale / 4)
    const trailingSwing = Math.tanh(
        (motionAt(progress - 0.045, motion).velocity
            - 0.86 * motionAt(progress - 0.155, motion).velocity) * speedScale / 3,
    ) * Math.min(1, (1 - progress) * 5)
    const rollStart = 0.64
    const rollLength = 1 - rollStart
    const overhang = Math.max(fall.position - 1, 0)
    const canvasWidth = viewport.width + 2 * viewport.padX
    const canvasHeight = viewport.height + viewport.padBottom
    for (let column = 0; column <= columns; column++) {
        const u = column / columns
        const slack = 0.48 + 0.29 * Math.cos(u * Math.PI * 2 + 0.48)
            + 0.13 * Math.sin(u * Math.PI * 3.1 - 0.63)
        // Give each column a different short delay. The difference grows naturally during the fall.
        const delayed = motionAt(progress - slack * motion.lag * 0.11, motion)
        const delay = (fall.position - delayed.position) * Math.min(1, (1 - progress) * 5)
        const angle = speed * motion.curl * (0.9 + slack * 0.78)
        for (let row = 0; row <= rows; row++) {
            const v = row / rows
            const tip = Math.max(0, (v - rollStart) / rollLength)
            const free = v * v
            const arc = Math.abs(angle) > 0.0001 ? rollLength * Math.sin(angle * tip) / angle : rollLength * tip
            const depth = Math.abs(angle) > 0.0001 ? rollLength * (1 - Math.cos(angle * tip)) / angle : 0
            const skew = (u - 0.5) * trailingSwing * motion.swing * 0.18 * free
            const flare = overhang * tip * (0.28 + slack * 0.7)
            const spill = overhang * tip * tip * (0.3 + slack * 0.56)
            const x = (u - 0.5) * (1 + depth * 0.65 + flare) + 0.12 * trailingSwing * motion.swing * free
            const y = Math.min(fall.position - 1, 0) + Math.min(v, rollStart) + arc
                + overhang * free + spill - delay * free + skew + depth * 0.15
            const magnification = 1 / (1 - depth * 0.46)
            const index = (row * (columns + 1) + column) * 5
            vertices[index] = (viewport.padX + (x * magnification + 0.5) * viewport.width) / canvasWidth
            vertices[index + 1] = ((y - 0.5) * magnification + 0.5) * viewport.height / canvasHeight
            vertices[index + 2] = u
            vertices[index + 3] = v
            vertices[index + 4] = 1 - Math.abs(angle) * tip * tip * 0.19
        }
    }
}

function clothTriangles(columns: number, rows: number) {
    const triangles = new Uint16Array(columns * rows * 6)
    let index = 0
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
            const a = y * (columns + 1) + x
            const c = a + columns + 1
            triangles.set([a, a + 1, c, a + 1, c + 1, c], index)
            index += 6
        }
    }
    return triangles
}

function makeClothRenderer(canvas: HTMLCanvasElement, mesh = { columns: 24, rows: 30 }) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: false, stencil: false })
    if (!gl) return null
    const { columns, rows } = mesh
    const vertices = new Float32Array((columns + 1) * (rows + 1) * 5)
    const triangles = clothTriangles(columns, rows)
    const program = gl.createProgram()
    const vertex = gl.createShader(gl.VERTEX_SHADER)
    const fragment = gl.createShader(gl.FRAGMENT_SHADER)
    const points = gl.createBuffer(), indices = gl.createBuffer(), sheet = gl.createTexture()
    function dispose() {
        gl!.deleteProgram(program)
        gl!.deleteShader(vertex); gl!.deleteShader(fragment)
        gl!.deleteBuffer(points); gl!.deleteBuffer(indices); gl!.deleteTexture(sheet)
        gl!.getExtension("WEBGL_lose_context")?.loseContext()
    }
    if (!program || !vertex || !fragment || !points || !indices || !sheet) {
        dispose()
        return null
    }
    gl.shaderSource(vertex, `
        attribute vec2 position, uv;
        attribute float light;
        varying vec2 texCoord;
        varying float shade;
        void main(){
            texCoord = uv;
            shade = light;
            gl_Position = vec4(position.x * 2.0 - 1.0, 1.0 - position.y * 2.0, 0.0, 1.0);
        }`)
    gl.shaderSource(fragment, `
        precision mediump float;
        uniform sampler2D photo;
        varying vec2 texCoord;
        varying float shade;
        void main(){
            vec4 color = texture2D(photo, texCoord);
            gl_FragColor = vec4(color.rgb * shade, color.a);
        }`)
    gl.compileShader(vertex); gl.compileShader(fragment)
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        dispose()
        return null
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, points)
    gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW)
    const attributes = [["position", 2, 0], ["uv", 2, 8], ["light", 1, 16]] as const
    for (const [name, size, offset] of attributes) {
        const location = gl.getAttribLocation(program, name)
        gl.enableVertexAttribArray(location)
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 20, offset)
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW)
    gl.bindTexture(gl.TEXTURE_2D, sheet)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    let viewport: ClothViewport
    function drawMesh() {
        gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, vertices)
        gl!.clear(gl!.COLOR_BUFFER_BIT)
        gl!.drawElements(gl!.TRIANGLES, triangles.length, gl!.UNSIGNED_SHORT, 0)
        return true
    }
    return {
        prepare(source: HTMLCanvasElement | HTMLImageElement, bounds: ClothViewport) {
            if (gl.isContextLost()) return false
            viewport = bounds
            canvas.width = bounds.width + 2 * bounds.padX
            canvas.height = bounds.height + bounds.padBottom
            gl.viewport(0, 0, canvas.width, canvas.height)
            try {
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
                return gl.getError() === gl.NO_ERROR
            } catch {
                return false
            }
        },
        paint(progress: number, motion: ClothMotion) {
            if (gl.isContextLost()) return false
            clothVertices(vertices, columns, rows, progress, motion, viewport)
            return drawMesh()
        },
        paintMesh(fill: (vertices: Float32Array, columns: number, rows: number) => void) {
            if (gl.isContextLost()) return false
            fill(vertices, columns, rows)
            return drawMesh()
        },
        release() {
            if (gl.isContextLost()) return
            canvas.width = canvas.height = 1
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
        },
        dispose,
    }
}

function makeClothFallback(source: HTMLCanvasElement, viewport: ClothViewport) {
    const columns = 8, rows = 13
    const vertices = new Float32Array((columns + 1) * (rows + 1) * 5)
    const triangles = clothTriangles(columns, rows)
    const width = viewport.width + 2 * viewport.padX
    const height = viewport.height + viewport.padBottom
    // Draw the same mesh as affine triangles when the photo cannot be used as a WebGL texture.
    return (context: CanvasRenderingContext2D, progress: number, motion: ClothMotion) => {
        clothVertices(vertices, columns, rows, progress, motion, viewport)
        for (let n = 0; n < triangles.length; n += 3) {
            const a = triangles[n] * 5, b = triangles[n + 1] * 5, c = triangles[n + 2] * 5
            const x = vertices[a] * width, y = vertices[a + 1] * height
            const bx = vertices[b] * width, by = vertices[b + 1] * height
            const cx = vertices[c] * width, cy = vertices[c + 1] * height
            if (Math.max(y, by, cy) < 0 || Math.min(y, by, cy) > height) continue
            const u = vertices[a + 2] * source.width, v = vertices[a + 3] * source.height
            const du1 = vertices[b + 2] * source.width - u, dv1 = vertices[b + 3] * source.height - v
            const du2 = vertices[c + 2] * source.width - u, dv2 = vertices[c + 3] * source.height - v
            const determinant = du1 * dv2 - du2 * dv1
            const xx = ((bx - x) * dv2 - (cx - x) * dv1) / determinant
            const xy = ((by - y) * dv2 - (cy - y) * dv1) / determinant
            const yx = ((cx - x) * du1 - (bx - x) * du2) / determinant
            const yy = ((cy - y) * du1 - (by - y) * du2) / determinant
            const middleX = (x + bx + cx) / 3, middleY = (y + by + cy) / 3
            const overlap = 1.055
            context.save()
            context.beginPath()
            context.moveTo(middleX + (x - middleX) * overlap, middleY + (y - middleY) * overlap)
            context.lineTo(middleX + (bx - middleX) * overlap, middleY + (by - middleY) * overlap)
            context.lineTo(middleX + (cx - middleX) * overlap, middleY + (cy - middleY) * overlap)
            context.clip()
            context.setTransform(xx, xy, yx, yy, x - xx * u - yx * v, y - xy * u - yy * v)
            context.drawImage(source, 0, 0)
            context.restore()
        }
    }
}

function clothSource(photo: HTMLImageElement, width: number, height: number, fit: "cover" | "contain", surface: string, radius = 0) {
    const canvas = document.createElement("canvas")
    canvas.width = width; canvas.height = height
    const context = canvas.getContext("2d")
    if (!context) return canvas
    const scale = (fit === "contain" ? Math.min : Math.max)(width / photo.naturalWidth, height / photo.naturalHeight)
    const w = photo.naturalWidth * scale, h = photo.naturalHeight * scale
    if (radius > 0 && typeof context.roundRect === "function") {
        context.beginPath()
        context.roundRect(0, 0, width, height, radius)
        context.clip()
    }
    context.fillStyle = surface
    context.fillRect(0, 0, width, height)
    context.drawImage(photo, (width - w) / 2, (height - h) / 2, w, h)
    return canvas
}


type Photo = { src: string; srcSet?: string; alt?: string }
type ScrollTask = (time: number, commit: (work: () => void) => void) => void
type ScrollWindow = Window & { __paperFlexScrollClock?: { enqueue: (task: ScrollTask) => () => void } }
type AdvancedCategory = "image" | "scroll" | "hover" | "appear" | "lightbox"
type Props = {
    image?: Photo; link?: string; style?: React.CSSProperties
    lightbox?: boolean; lightboxFlex?: number; lightboxPadding?: number; phonePadding?: number
    lightboxBackground?: string
    lightboxSpring?: Partial<ClothSpring>
    strength: number; direction: "toward" | "away"; range: number
    sensitivity: number; curvature: number; perspective: number; damping: number; flattenTime: number
    fit: "cover" | "contain"; radius: number; mobile: boolean; debug: boolean
    fitImage: boolean
    advancedSettings?: boolean
    advancedCategory?: AdvancedCategory
    appear: boolean; appearDelay?: number
    appearStiffness?: number; appearDamping?: number; appearMass?: number
    hoverStrength: number; hoverRadius: number; hoverStiffness: number; hoverDamping: number
    hoverEdgeFlex: number; pokeStrength: number
}

const defaults = {
    lightbox: false, lightboxFlex: 70, lightboxPadding: 80, phonePadding: 20,
    lightboxBackground: "rgba(0, 0, 0, 0.7)",
    lightboxSpring: { stiffness: 120, damping: 20, mass: 0.5 },
    strength: 0.2, direction: "toward", range: 45, sensitivity: 0.4,
    curvature: 85, perspective: 300, damping: 180, flattenTime: 600, fit: "cover",
    radius: 0, mobile: true, debug: false, fitImage: true, advancedSettings: false, advancedCategory: "image",
    appear: false, appearDelay: 0,
    appearStiffness: 80, appearDamping: 20, appearMass: 2,
    hoverStrength: 0.5, hoverRadius: 40, hoverStiffness: 140, hoverDamping: 30,
    hoverEdgeFlex: 40, pokeStrength: 1,
} as const

// The outer 40% of each end is a circular arc tangent to the flat middle.
// Positions are in card-height units. Homogeneous w gives perspective-correct UVs.
const vertex = `
attribute vec2 uv;
uniform vec2 angles;
uniform float eye, overscan;
uniform vec3 hover;
uniform vec2 hoverAspect;
uniform float hoverRadius, hoverEdgeFlex;
uniform mediump vec2 uvScale;
varying vec2 photoUV;
void main() {
    float side = uv.y < 0.5 ? -1.0 : 1.0;
    float a = uv.y < 0.5 ? angles.x : angles.y;
    float s = max(0.0, abs(uv.y - 0.5) - 0.1);
    float y = uv.y - 0.5;
    float z = 0.0;
    if (abs(a) > 0.0005 && s > 0.0) {
        float r = 0.4 / a;
        y = side * (0.1 + r * sin(s / r));
        z = r * (1.0 - cos(s / r));
    }
    float w = 1.0 - z / eye;
    vec2 position = vec2(uv.x * 2.0 - 1.0, -2.0 * y);
    if (hover.z > 0.0) {
        vec2 delta = (uv - hover.xy) * hoverAspect / hoverRadius;
        float falloff = max(0.0, 1.0 - dot(delta, delta));
        vec2 edge = min(uv, 1.0 - uv) * hoverAspect;
        float pinned = smoothstep(0.0, 0.14, min(edge.x, edge.y));
        float force = hover.z * falloff * falloff;
        float depth = force * pinned;
        if (hoverEdgeFlex > 0.0) {
            // Release a little depth at the edge and pull the nearby silhouette inward.
            // Contained images can end before the mesh boundary.
            vec2 halfImage = min(vec2(0.5), 0.5 / uvScale);
            vec2 edgeRange = min(vec2(0.18), halfImage * hoverAspect);
            vec2 edgeGap = max(vec2(0.0), halfImage - abs(uv - 0.5)) * hoverAspect;
            vec2 edgeWeight = (1.0 - smoothstep(vec2(0.0), edgeRange, edgeGap)) * (edgeRange / 0.18);
            vec2 inward = sign(0.5 - uv) * vec2(1.0, -1.0) / hoverAspect;
            position += 0.9 * force * hoverEdgeFlex * edgeWeight * inward;
            depth += 0.3 * force * hoverEdgeFlex * (1.0 - pinned);
        }
        vec2 pivot = vec2(2.0 * hover.x - 1.0, 1.0 - 2.0 * hover.y);
        // Keep perspective centered beneath the pointer and add a small inward stretch.
        position += depth * (pivot / eye - 0.45 * (position - w * pivot));
        w += depth / eye;
    }
    gl_Position = vec4(position / overscan, 0.0, w);
    photoUV = uv;
}`

const fragment = `
precision mediump float;
uniform sampler2D photo;
uniform vec2 card, uvScale;
uniform float radius, feather;
varying vec2 photoUV;
void main() {
    vec2 p = (photoUV - 0.5) * uvScale + 0.5;
    if (min(p.x,p.y) < 0.0 || max(p.x,p.y) > 1.0) discard;
    vec2 q = abs((photoUV - 0.5) * card) - (card * 0.5 - radius);
    float sdf = length(max(q,0.0)) + min(max(q.x,q.y),0.0) - radius;
    float mask = 1.0 - smoothstep(-feather, 0.0, sdf);
    vec4 c = texture2D(photo, p);
    gl_FragColor = c * mask;
}`

function renderScale(width: number, height: number, overscan: number) {
    const dpr = window.devicePixelRatio || 1
    const edgeLimit = 2400 / (overscan * Math.max(width, height))
    const baseline = Math.min(dpr, 1.5, edgeLimit)
    const pixelLimit = Math.sqrt(2_600_000 / (width * height * overscan * overscan))
    // Keep the original quality floor and use Retina resolution where the buffer can afford it.
    return Math.max(baseline, Math.min(dpr, 2, edgeLimit, pixelLimit))
}

const stripRows = 80
const stripCount = (stripRows + 1) * 2

function createMesh() {
    const columns = 56, rows = 48
    const vertices = new Float32Array((stripCount + (columns + 1) * (rows + 1)) * 2)
    for (let row = 0; row <= stripRows; row++) {
        vertices.set([0, row / stripRows, 1, row / stripRows], row * 4)
    }
    const indices = new Uint16Array(columns * rows * 6)
    for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
            const vertex = stripCount + row * (columns + 1) + col
            vertices[vertex * 2] = col / columns
            vertices[vertex * 2 + 1] = row / rows
            if (row === rows || col === columns) continue
            const nextRow = vertex + columns + 1
            indices.set([vertex, nextRow, vertex + 1, vertex + 1, nextRow, nextRow + 1], (row * columns + col) * 6)
        }
    }
    return { vertices, indices }
}

let mesh: ReturnType<typeof createMesh> | undefined

function textureDensity(photo: HTMLImageElement, url: string) {
    // naturalWidth is reported in density-corrected CSS pixels for srcset images.
    for (const [, candidate, amount, unit] of photo.srcset.matchAll(/(?:^|,\s*)(\S+)\s+(\d+(?:\.\d+)?)([wx])\s*(?=,|$)/g)) {
        try {
            if (Number(amount) > 0 && new URL(candidate, photo.baseURI).href === url) {
                return unit === "w" ? Number(amount) / photo.naturalWidth : Number(amount)
            }
        } catch { /* The browser ignores invalid srcset candidates. */ }
    }
    return 1
}

function textureSize(photo: HTMLImageElement, width: number, height: number, overscan: number, fit: Props["fit"], density: number) {
    const scaleForFit = fit === "contain" ? Math.min : Math.max
    const fitScale = scaleForFit(width / photo.naturalWidth, height / photo.naturalHeight)
    const longestSide = Math.max(photo.naturalWidth, photo.naturalHeight)
    const shortestSide = Math.min(photo.naturalWidth, photo.naturalHeight)
    const sourceLimit = Math.min(Math.round(longestSide * density), 3072, Math.floor(Math.sqrt(4_000_000 * longestSide / shortestSide)))
    const needed = width > 0 && height > 0 ? longestSide * fitScale * renderScale(width, height, overscan) * overscan : 0
    const required = Math.min(sourceLimit, Math.ceil(needed))
    // Warm thumbnails at a size suitable for opening them within the viewport.
    const viewportSize = Math.min(1024, Math.max(768, window.innerWidth * 1.35))
    const tier = Math.min(sourceLimit, Math.ceil(Math.max(required, viewportSize) / 256) * 256)
    return { width: Math.max(1, Math.round(photo.naturalWidth * tier / longestSide)),
        height: Math.max(1, Math.round(photo.naturalHeight * tier / longestSide)), tier, required }
}

type CachedTexture = {
    bitmap?: ImageBitmap
    ready: Promise<ImageBitmap | null>
    users: number
    pixels: number
}
const textures = new Map<string, CachedTexture>()

function trimTextures() {
    let pixels = 0
    for (const entry of textures.values()) pixels += entry.pixels
    for (const [key, entry] of textures) {
        if (textures.size <= 8 && pixels <= 12_000_000) break
        if (entry.users || !entry.bitmap) continue
        entry.bitmap.close()
        textures.delete(key)
        pixels -= entry.pixels
    }
}

const framerImageURL = /^https:\/\/framerusercontent\.com\/images\//i

function canReusePhoto(photo: HTMLImageElement, url: string) {
    return photo.crossOrigin != null || url.startsWith("data:") || new URL(url, photo.baseURI).origin === window.location.origin
}

function acquireTexture(photo: HTMLImageElement, url: string, size: ReturnType<typeof textureSize>) {
    const key = url + "|" + size.tier
    let entry = textures.get(key)
    if (entry) {
        // Refresh the entry's position in the least-recently-used order.
        textures.delete(key)
    } else {
        const pending: CachedTexture = {
            users: 0, pixels: size.width * size.height,
            ready: Promise.resolve().then(async () => {
                const resize = (source: HTMLImageElement | Blob) => createImageBitmap(source, {
                    resizeWidth: size.width, resizeHeight: size.height,
                    resizeQuality: "high", premultiplyAlpha: "premultiply",
                })
                const reused = canReusePhoto(photo, url) ? await resize(photo).catch(() => null) : null
                const bitmap = reused ?? await fetch(url).then(async response => {
                    if (!response.ok) throw Error("Image unavailable")
                    return resize(await response.blob())
                })
                pending.bitmap = bitmap
                trimTextures()
                return bitmap
            }).catch(() => {
                if (textures.get(key) === pending) textures.delete(key)
                return null
            }),
        }
        entry = pending
    }
    textures.set(key, entry)
    entry.users++
    const current = entry
    return { bitmap: current.bitmap, ready: current.ready, release() { current.users--; trimTextures() } }
}

const pendingGpuWork = new Map<() => void, () => boolean>()
const pendingEntranceWork = new Set<() => void>()
let activeClothEntrances = 0
let gpuWorkScheduled = false, deferGpuUntil = 0
let viewportSettlesAt = 0

function scheduleGpuWork() {
    if (gpuWorkScheduled) return
    if (!pendingEntranceWork.size) {
        if (!pendingGpuWork.size) return
        if (activeClothEntrances > 0 && !Array.from(pendingGpuWork.values()).some(isPriority => isPriority())) return
    }
    gpuWorkScheduled = true
    const delay = deferGpuUntil - performance.now()
    if (delay > 0) {
        window.setTimeout(() => { gpuWorkScheduled = false; scheduleGpuWork() }, delay)
        return
    }
    // Run at most one setup step per frame, after browser work has had a chance to paint.
    requestAnimationFrame(() => {
        const run = () => {
            gpuWorkScheduled = false
            try {
                if (performance.now() < deferGpuUntil) return
                const prepare = pendingEntranceWork.values().next().value
                if (prepare) {
                    pendingEntranceWork.delete(prepare)
                    prepare()
                    return
                }
                // Only warm an interactive texture during a reveal if the user is using it.
                let work = activeClothEntrances > 0 ? undefined : pendingGpuWork.keys().next().value
                for (const [candidate, isPriority] of pendingGpuWork) {
                    if (isPriority()) { work = candidate; break }
                }
                if (work) { pendingGpuWork.delete(work); work() }
            } finally {
                scheduleGpuWork()
            }
        }
        if (!pendingEntranceWork.size && typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 120 })
        else window.setTimeout(run, 0)
    })
}

function queueGpuWork(work: () => void, isPriority: () => boolean) {
    pendingGpuWork.set(work, isPriority)
    scheduleGpuWork()
    return () => { pendingGpuWork.delete(work) }
}

const pendingClothFrames = new Set<ScrollTask>()
let clothFrame = 0

function queueClothFrame(task: ScrollTask) {
    pendingClothFrames.add(task)
    if (!clothFrame) {
        clothFrame = requestAnimationFrame(time => {
            clothFrame = 0
            const tasks = Array.from(pendingClothFrames)
            pendingClothFrames.clear()
            const writes: (() => void)[] = []
            for (const current of tasks) current(time, work => writes.push(work))
            for (const write of writes) write()
        })
    }
    return () => {
        pendingClothFrames.delete(task)
        if (!pendingClothFrames.size && clothFrame) {
            cancelAnimationFrame(clothFrame)
            clothFrame = 0
        }
    }
}

type Renderer = {
    dispose(): void
    resize(w: number, h: number, props: Props): void
    replaceTexture(bitmap: ImageBitmap): boolean
    draw(w: number, h: number, top: number, bottom: number, dent: [number, number, number], props: Props): boolean
}

function* makeRenderer(canvas: HTMLCanvasElement, photo: HTMLImageElement, textureSource: TexImageSource, overscan: number): Generator<void, Renderer | null> {
    // The fragment shader feathers the silhouette. Avoid a second, multisampled buffer.
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false })
    if (!gl) return null
    const shaders: WebGLShader[] = []
    const program = gl.createProgram()
    const buffer = gl.createBuffer()
    const indexBuffer = gl.createBuffer()
    let texture: WebGLTexture | null = null
    let installed = false
    function uploadTexture(source: TexImageSource) {
        if (!gl || gl.isContextLost()) return false
        const next = gl.createTexture()
        if (!next) return false
        try {
            gl.bindTexture(gl.TEXTURE_2D, next)
            for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE)
            for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR)
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
            if (gl.getError() !== gl.NO_ERROR) throw Error("Texture upload failed")
        } catch {
            gl.deleteTexture(next)
            gl.bindTexture(gl.TEXTURE_2D, texture)
            return false
        }
        // Keep the last complete texture bound if a larger image fails to upload.
        gl.deleteTexture(texture)
        texture = next
        return true
    }
    function dispose() {
        gl!.deleteBuffer(buffer)
        gl!.deleteBuffer(indexBuffer)
        gl!.deleteTexture(texture)
        gl!.deleteProgram(program)
        shaders.forEach(shader => gl!.deleteShader(shader))
        gl!.getExtension("WEBGL_lose_context")?.loseContext()
    }
    try {
        if (!program || !buffer || !indexBuffer) throw Error("GPU allocation failed")
        for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
            const shader = gl.createShader(type)
            if (!shader) throw Error("Shader allocation failed")
            shaders.push(shader)
            gl.shaderSource(shader, source)
            gl.compileShader(shader)
            gl.attachShader(program, shader)
        }
        gl.bindAttribLocation(program, 0, "uv")
        gl.linkProgram(program)
        const parallel = gl.getExtension("KHR_parallel_shader_compile")
        if (parallel) {
            while (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
                yield
                if (gl.isContextLost()) return null
            }
        }
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Shader link failed")
        gl.useProgram(program)
        const { vertices, indices } = mesh ??= createMesh()
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
        gl.enableVertexAttribArray(0)
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
        if (!uploadTexture(textureSource)) return null
        const uniform = (name: string) => gl.getUniformLocation(program, name)
        const angle = uniform("angles"), eye = uniform("eye"), size = uniform("card")
        const scale = uniform("uvScale"), radius = uniform("radius"), feather = uniform("feather")
        const hover = uniform("hover"), hoverAspect = uniform("hoverAspect"), hoverRadius = uniform("hoverRadius")
        const hoverEdgeFlex = uniform("hoverEdgeFlex")
        gl.uniform1f(uniform("overscan"), overscan)
        let previousWidth = 0, previousHeight = 0, previousDpr = 0
        const context = gl
        function resize(w: number, h: number, props: Props) {
            if (w <= 0 || h <= 0) return
            const dpr = renderScale(w, h, overscan)
            if (w === previousWidth && h === previousHeight && dpr === previousDpr) return
            previousWidth = w; previousHeight = h; previousDpr = dpr
            const cw = Math.max(1, Math.round(w * overscan * dpr))
            const ch = Math.max(1, Math.round(h * overscan * dpr))
            if (canvas.width !== cw) canvas.width = cw
            if (canvas.height !== ch) canvas.height = ch
            context.viewport(0, 0, cw, ch)
            const ratio = (w / h) / (photo.naturalWidth / photo.naturalHeight)
            const fit = props.fit === "contain" ? Math.max : Math.min
            context.uniform2f(scale, fit(1,ratio), fit(1,1/ratio))
            context.uniform1f(eye, Math.max(1, props.perspective / h))
            context.uniform2f(size, w, h)
            const shortSide = Math.min(w, h)
            context.uniform2f(hoverAspect, w / shortSide, h / shortSide)
            context.uniform1f(hoverRadius, props.hoverRadius / 100)
            context.uniform1f(hoverEdgeFlex, props.hoverEdgeFlex / 100)
            context.uniform1f(radius, Math.min(props.radius, w/2, h/2))
            context.uniform1f(feather, 1 / dpr)
        }
        installed = true
        return {
            dispose, resize,
            replaceTexture(bitmap: ImageBitmap) {
                if (!uploadTexture(bitmap)) return false
                previousWidth = 0
                return true
            },
            draw(w: number, h: number, top: number, bottom: number, dent: [number, number, number], props: Props) {
                if (gl.isContextLost()) return false
                resize(w, h, props)
                gl.uniform2f(angle, top, bottom)
                gl.uniform3f(hover, ...dent)
                gl.clear(gl.COLOR_BUFFER_BIT)
                if (dent[2] > 0) gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
                else gl.drawArrays(gl.TRIANGLE_STRIP, 0, stripCount)
                return !gl.isContextLost()
            },
        }
    } catch {
        return null
    } finally {
        if (!installed) dispose()
    }
}

function smooth(value: number) {
    const x = Math.min(1, Math.max(0,value))
    return x * x * (3 - 2*x)
}

const angleTolerance = 0.0008
const springTolerance = 0.0005
const pokeAttack = 60
const pokeRelease = 340

type Spring = { value: number; velocity: number }
type Point = { x: number; y: number }

type LightboxRect = { x: number; y: number; width: number; height: number }

function lightboxPhotoBox(box: LightboxRect, ratio: number): LightboxRect {
    const width = Math.min(box.width, box.height * ratio)
    const height = width / ratio
    return { x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height }
}

// Refine the simulated fabric in 3D before projection. Each pass of cubic
// subdivision keeps the endpoints and straight lines exact, including at rest.
function makeClothSurface(columns: number, rows: number) {
    const stride = columns + 1
    const fineStride = columns * 4 + 1
    const horizontal = new Float32Array(fineStride * (rows + 1) * 3)
    const surface = new Float32Array(fineStride * (rows * 4 + 1) * 3)
    const longest = Math.max(columns, rows)
    const line = new Float32Array((longest + 1) * 3)
    const half = new Float32Array((longest * 2 + 1) * 3)
    function subdivide(input: Float32Array, count: number, output: Float32Array, offset: number, jump: number) {
        for (let i = 0; i <= count; i++) {
            for (let axis = 0; axis < 3; axis++) {
                const a = i * 3 + axis, b = offset + 2 * i * jump + axis
                const value = input[a]
                output[b] = i === 0 || i === count ? value :
                    (input[a - 3] + 6 * value + input[a + 3]) * 0.125
                if (i < count) output[b + jump] = (value + input[a + 3]) * 0.5
            }
        }
    }
    function refineLine(input: Float32Array, output: Float32Array, start: number, offset: number, step: number, count: number) {
        // Spread tight folds over adjacent samples without changing the solver.
        for (let i = 0; i <= count; i++) {
            for (let axis = 0; axis < 3; axis++) {
                const a = start + i * step + axis
                line[i * 3 + axis] = i === 0 || i === count ? input[a] :
                    (input[a - step] + 2 * input[a] + input[a + step]) * 0.25
            }
        }
        subdivide(line, count, half, 0, 3)
        subdivide(half, 2 * count, output, offset, step)
    }
    return (points: Float32Array) => {
        for (let y = 0; y <= rows; y++) refineLine(points, horizontal, y * stride * 3, y * fineStride * 3, 3, columns)
        for (let x = 0; x < fineStride; x++) refineLine(horizontal, surface, x * 3, x * 3, fineStride * 3, rows)
        return surface
    }
}

function makeLightboxCloth(columns: number, rows: number, ratio: number, pickup: Point) {
    const stride = columns + 1
    const count = stride * (rows + 1)
    // Use the short side as the unit of length. Keep the same rest mesh while zooming.
    const sheetWidth = Math.max(1, ratio)
    const sheetHeight = Math.max(1, 1 / ratio)
    const rest = new Float32Array(count * 3)
    const position = new Float32Array(count * 3)
    const previous = new Float32Array(count * 3)
    const inverseMass = new Float32Array(count)
    const slack = new Float32Array(count)
    const links: { a: number; b: number; length: number; weight: number; share: number }[] = []
    const gripX = 0.5 + (Math.max(0, Math.min(1, pickup.x)) - 0.5) * 0.7
    const gripY = 0.5 + (Math.max(0, Math.min(1, pickup.y)) - 0.5) * 0.7
    for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
            const i = row * stride + col
            const u = col / columns, v = row / rows
            rest[i * 3] = (u - 0.5) * sheetWidth
            rest[i * 3 + 1] = (v - 0.5) * sheetHeight
            const distance = Math.hypot((u - gripX) * 1.04, (v - gripY) * 0.91)
            inverseMass[i] = smooth((distance - 0.085) / 0.215)
            // Broad folds trail different distances from the grip.
            slack[i] = smooth((distance - 0.08) / 0.67) * (0.85 + 0.15 * v)
        }
    }
    position.set(rest)
    previous.set(rest)
    function connect(a: number, b: number, weight: number) {
        const mass = inverseMass[a] + inverseMass[b]
        if (!mass) return
        links.push({
            a: a * 3, b: b * 3,
            length: Math.hypot(rest[a * 3] - rest[b * 3], rest[a * 3 + 1] - rest[b * 3 + 1]),
            weight, share: inverseMass[a] / mass,
        })
    }
    for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
            const a = row * stride + col
            if (col < columns) connect(a, a + 1, 0.96)
            if (row < rows) connect(a, a + stride, 0.96)
            if (col < columns && row < rows) {
                connect(a, a + stride + 1, 0.76)
                connect(a + 1, a + stride, 0.76)
            }
            if (col + 2 <= columns) connect(a, a + 2, 0.22)
            if (row + 2 <= rows) connect(a, a + 2 * stride, 0.22)
        }
    }
    const step = 1 / 120
    const retention = Math.exp(-12 * step)
    let accumulator = 0
    function advance(elapsed: number, pull: number, travelX: number, travelY: number) {
        accumulator += elapsed
        if (accumulator < step) return
        const wind = Math.abs(pull)
        while (accumulator >= step) {
            accumulator -= step
            for (let i = 0; i < count; i++) {
                if (!inverseMass[i]) continue
                const x = i * 3, y = x + 1, z = x + 2
                const spread = slack[i]
                const wantX = rest[x] - pull * travelX * spread * 0.20
                const wantY = rest[y] + (wind * 0.08 - pull * travelY * 0.20) * spread
                const wantZ = -pull * 0.40 * spread
                const tension = (1 - inverseMass[i]) * 440 + 160
                const px = position[x], py = position[y], pz = position[z]
                position[x] += (px - previous[x]) * retention + (wantX - px) * tension * step * step
                position[y] += (py - previous[y]) * retention + (wantY - py) * tension * step * step
                position[z] += (pz - previous[z]) * retention + (wantZ - pz) * tension * step * step
                previous[x] = px; previous[y] = py; previous[z] = pz
            }
            for (let pass = 0; pass < 4; pass++) {
                // Alternate the sweep direction so one side does not flatten ahead of the other.
                for (let i = 0; i < links.length; i++) {
                    const { a, b, length, weight, share } = links[pass % 2 ? links.length - 1 - i : i]
                    const dx = position[b] - position[a]
                    const dy = position[b + 1] - position[a + 1]
                    const dz = position[b + 2] - position[a + 2]
                    const current = Math.sqrt(dx * dx + dy * dy + dz * dz)
                    if (current < 0.000001) continue
                    const correction = (1 - length / current) * weight
                    const near = share * correction, far = (1 - share) * correction
                    position[a] += dx * near; position[b] -= dx * far
                    position[a + 1] += dy * near; position[b + 1] -= dy * far
                    position[a + 2] += dz * near; position[b + 2] -= dz * far
                }
            }
        }
    }
    function atRest() {
        for (let i = 0; i < position.length; i++) {
            if (Math.abs(position[i] - rest[i]) > 0.0005 || Math.abs(position[i] - previous[i]) > 0.0007) return false
        }
        return true
    }
    const refineSurface = makeClothSurface(columns, rows)
    return { surface: () => refineSurface(position), advance, atRest, sheetWidth, sheetHeight }
}

function openClothLightbox(
    trigger: HTMLElement, poster: HTMLImageElement, root: HTMLElement, props: Props, press: Point,
    keyboard = false,
) {
    const doc = poster.ownerDocument
    const view = doc.defaultView
    const src = poster.currentSrc || poster.src
    if (!view || !src || !poster.naturalWidth || typeof HTMLDialogElement === "undefined") return

    const dialog = doc.createElement("dialog")
    dialog.className = "cloth-flex-lightbox"
    dialog.setAttribute("aria-label", "Photograph preview")
    dialog.setAttribute("data-lenis-prevent", "")
    dialog.style.cssText = "position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;overflow:hidden;overscroll-behavior:contain;background:transparent;color:white"
    const stage = doc.createElement("div")
    stage.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none"
    const backdrop = doc.createElement("div")
    backdrop.style.cssText = "position:absolute;inset:0;opacity:0"
    backdrop.style.backgroundColor = props.lightboxBackground ?? defaults.lightboxBackground
    const close = doc.createElement("button")
    close.type = "button"
    close.setAttribute("aria-label", "Close photograph")
    close.autofocus = true
    // Safari can draw its native autofocus ring around this viewport-sized button.
    // Limit the replacement focus indicator to keyboard use inside this dialog.
    dialog.style.outline = "none"
    close.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;appearance:none;background:transparent;cursor:zoom-out;outline-offset:-5px;-webkit-tap-highlight-color:transparent"
    function focusRing(show: boolean) {
        close.style.outline = show ? "2px solid white" : "none"
        close.style.boxShadow = show ? "inset 0 0 0 6px rgba(0,0,0,.6)" : "none"
    }
    focusRing(keyboard)
    dialog.addEventListener("pointerdown", () => focusRing(false))
    const image = doc.createElement("img")
    image.alt = poster.alt
    image.draggable = false
    image.decoding = "async"
    if (poster.crossOrigin) image.crossOrigin = poster.crossOrigin
    image.style.cssText = "position:absolute;top:0;left:0;display:block;object-fit:cover;pointer-events:none"
    const canvas = doc.createElement("canvas")
    canvas.setAttribute("aria-hidden", "true")
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;visibility:hidden"
    const styles = doc.createElement("style")
    styles.textContent = ".cloth-flex-lightbox::backdrop { background: transparent }"
    stage.append(backdrop, image, canvas)
    dialog.append(styles, stage, close)
    doc.body.append(dialog)
    try { dialog.showModal() } catch {
        dialog.remove()
        return
    }

    const ratio = poster.naturalWidth / poster.naturalHeight
    const reduce = view.matchMedia("(prefers-reduced-motion: reduce)")
    const motion = { value: 0, velocity: 0 }
    const originalOpacity = root.style.opacity
    const mix = (a: number, b: number, t: number) => a + (b - a) * t
    let start = sourceRect()
    let width = dialog.clientWidth, height = dialog.clientHeight
    let end = targetRect()
    let frame = 0, last = 0, target = 1, disposed = false
    let returnStart = 0, returnValue = 0, returnDuration = 0, returnSpeed = 0
    let returnFlex = 0, returnProgress = 0
    let cancelReturn: (() => void) | undefined
    let renderer: ReturnType<typeof makeClothRenderer> = null
    let settled = false, imageReady = false, detailReady = false, handoff = 0
    const detail = poster.srcset ? doc.createElement("img") : null
    let clothVelocity = 0, tailTime = 0
    const spring = props.lightboxSpring
    const springValue = (key: keyof ClothSpring, min: number, max: number) => {
        const value = spring?.[key]
        return typeof value === "number" && Number.isFinite(value)
            ? Math.min(max, Math.max(min, value))
            : defaults.lightboxSpring[key]
    }
    const mass = springValue("mass", 0.5, 4)
    const stiffness = springValue("stiffness", 50, 400) / mass
    const damping = springValue("damping", 8, 60) / mass
    const strength = Math.min(1, Math.max(0, (props.lightboxFlex ?? defaults.lightboxFlex) / 100))
    const mesh = { columns: 16, rows: 14 }
    const renderMesh = { columns: mesh.columns * 4, rows: mesh.rows * 4 }
    let cloth: ReturnType<typeof makeLightboxCloth> | undefined
    if (!reduce.matches && strength > 0 && (props.mobile || width > 767)) {
        deferGpuUntil = Math.max(deferGpuUntil, performance.now() + 420)
        const scale = Math.min(1.75, view.devicePixelRatio || 1, 1800 / Math.max(1, width, height))
        renderer = makeClothRenderer(canvas, renderMesh)
        if (renderer && !renderer.prepare(poster, {
            width: Math.max(1, Math.round(width * scale)),
            height: Math.max(1, Math.round(height * scale)),
            padX: 0, padBottom: 0,
        })) {
            renderer.dispose()
            renderer = null
        }
        if (renderer) cloth = makeLightboxCloth(mesh.columns, mesh.rows, ratio, press)
    }

    function sourceRect() {
        const { left, top, width, height } = root.getBoundingClientRect()
        const box = { x: left, y: top, width, height }
        return props.fit === "contain" ? lightboxPhotoBox(box, ratio) : box
    }
    function targetRect() {
        // Follow Mina Calder's page breakpoint, independent of the motion toggle.
        const requested = (view!.innerWidth || width) < 810
            ? props.phonePadding ?? defaults.phonePadding
            : props.lightboxPadding ?? defaults.lightboxPadding
        const inset = Math.min(Math.max(0, requested), Math.min(width, height) * 0.35)
        return lightboxPhotoBox({
            x: inset, y: inset,
            width: Math.max(1, width - 2 * inset),
            height: Math.max(1, height - 2 * inset),
        }, ratio)
    }
    function openingFlex() {
        return (1 - smooth((tailTime - 0.20) / 0.25)) * smooth(motion.value / 0.12)
    }
    function fillMesh(vertices: Float32Array, columns: number, rows: number) {
        const progress = motion.value
        const blend = Math.min(1, Math.max(0, progress))
        const cropX = Math.min(1, start.width / Math.max(1, start.height) / ratio)
        const cropY = Math.min(1, ratio * start.height / Math.max(1, start.width))
        const sheet = cloth!
        const scaleX = mix(start.width, end.width, progress) / sheet.sheetWidth
        const scaleY = mix(start.height, end.height, progress) / sheet.sheetHeight
        const centerX = mix(start.x + start.width / 2, end.x + end.width / 2, progress)
        const centerY = mix(start.y + start.height / 2, end.y + end.height / 2, progress)
        // Pick up a flattened sheet gently, then let the hem settle last.
        const flatten = target === 0
            ? mix(returnFlex, smooth(returnValue / 0.12), smooth(returnProgress / 0.15))
                * (1 - smooth((returnProgress - 0.15) / 0.83))
            : settled ? 0 : openingFlex()
        const stride = columns + 1
        const points = sheet.surface()
        for (let row = 0; row <= rows; row++) {
            const v = row / rows
            const above = Math.max(0, row - 1), below = Math.min(rows, row + 1)
            const slopeScale = 2 * rows * flatten / ((below - above) * sheet.sheetHeight)
            for (let column = 0; column <= columns; column++) {
                const u = column / columns
                const particle = (row * stride + column) * 3
                const x = mix((u - 0.5) * sheet.sheetWidth, points[particle], flatten)
                const y = mix((v - 0.5) * sheet.sheetHeight, points[particle + 1], flatten)
                const depth = points[particle + 2] * flatten
                const perspective = 1.45 / Math.max(0.95, 1.45 - depth)
                const top = (above * stride + column) * 3 + 2
                const bottom = (below * stride + column) * 3 + 2
                const slope = (points[bottom] - points[top]) * slopeScale
                const index = (row * stride + column) * 5
                vertices[index] = (centerX + scaleX * x * perspective) / width
                vertices[index + 1] = (centerY + scaleY * y * perspective) / height
                vertices[index + 2] = 0.5 + (u - 0.5) * mix(cropX, 1, blend)
                vertices[index + 3] = 0.5 + (v - 0.5) * mix(cropY, 1, blend)
                vertices[index + 4] = 1 - Math.min(0.16, Math.abs(slope) * 0.065) - Math.max(0, -depth) * 0.12
            }
        }
    }
    // Decode the responsive source while the mesh opens. Never change the
    // visible fallback's srcset at the moment the canvas stops drawing.
    function watchPhoto(photo: HTMLImageElement) {
        photo.onload = async () => {
            const selected = photo.currentSrc
            try { await photo.decode?.() } catch {
                if (!photo.complete || !photo.naturalWidth) return
            }
            if (disposed || target !== 1 || photo.currentSrc !== selected || !photo.naturalWidth) return
            if (photo === detail) {
                if (selected === image.currentSrc && imageReady) return
                detailReady = true
            }
            else imageReady = true
            if (settled) presentPhoto()
        }
    }
    function presentPhoto() {
        if (detail && detailReady) {
            detail.style.cssText = image.style.cssText
            detail.style.visibility = "visible"
            if (!detail.parentNode) stage.insertBefore(detail, canvas)
        } else if (!imageReady && canvas.style.visibility === "visible") return
        // Keep the last flat frame over the decoded photo for one paint.
        if (handoff || canvas.style.visibility !== "visible") return
        handoff = view!.requestAnimationFrame(() => {
            handoff = view!.requestAnimationFrame(() => {
                handoff = 0
                if (!disposed && target === 1 && settled) canvas.style.visibility = "hidden"
            })
        })
    }
    function paint(moving: boolean) {
        const progress = motion.value
        const blend = Math.min(1, Math.max(0, progress))
        backdrop.style.opacity = String(blend)
        const wasVisible = canvas.style.visibility === "visible"
        settled = !moving && target === 1
        if (target === 0 && detail?.parentNode) detail.remove()
        const meshVisible = (moving || wasVisible) && !reduce.matches && renderer?.paintMesh(fillMesh)
        canvas.style.visibility = meshVisible ? "visible" : "hidden"
        image.style.visibility = meshVisible && moving ? "hidden" : "visible"
        if (!meshVisible || settled) {
            image.style.transform = `translate3d(${mix(start.x, end.x, progress)}px,${mix(start.y, end.y, progress)}px,0)`
            image.style.width = `${Math.max(1, mix(start.width, end.width, progress))}px`
            image.style.height = `${Math.max(1, mix(start.height, end.height, progress))}px`
            image.style.borderRadius = `${props.radius * (1 - blend)}px`
        }
        if (settled) presentPhoto()
    }
    // Sample the source after smooth scrolling has updated the page. A native
    // scroll uses the same read/write queue as the thumbnail's own renderer.
    function returnFrame(time: number, commit: (work: () => void) => void) {
        cancelReturn = undefined
        if (disposed) return
        start = sourceRect()
        commit(() => tick(time))
    }
    function queueReturn() {
        if (disposed) return
        cancelReturn?.()
        const clock = (view as ScrollWindow).__paperFlexScrollClock
        cancelReturn = clock ? clock.enqueue(returnFrame) : queueClothFrame(returnFrame)
    }
    function tick(time: number) {
        if (disposed) return
        frame = 0
        const elapsed = last ? Math.min(32, Math.max(0, time - last)) / 1000 : 1 / 60
        last = time
        let moving = false
        if (target === 0) {
            const t = Math.max(0, (time - returnStart) / returnDuration)
            if (reduce.matches || t >= 1 || !start.width || !start.height) { dispose(); return }
            // Critically damped response in normalized time. Carry momentum
            // through a quick reversal, then taper the remaining displacement
            // and its derivative to zero at the same finite deadline.
            returnProgress = t
            const frequency = 5.6
            const a = frequency * returnValue + returnSpeed
            const decay = Math.exp(-frequency * t)
            const distance = (returnValue + a * t) * decay
            const speed = (returnSpeed - frequency * a * t) * decay
            const tail = Math.max(0, (t - 0.55) / 0.45)
            const envelope = 1 - smooth(tail)
            motion.value = distance * envelope
            motion.velocity = (speed * envelope - distance * 6 * tail * (1 - tail) / 0.45) * 1000 / returnDuration
            moving = true
        } else if (!reduce.matches) {
            moving = advanceSpring(motion, target, elapsed, stiffness, damping)
        }
        clothVelocity += (motion.velocity - clothVelocity) * -Math.expm1(-elapsed / 0.055)
        if (!moving) motion.value = target
        tailTime = moving ? 0 : tailTime + elapsed
        if (cloth && !reduce.matches) {
            const travelX = (end.x + end.width / 2 - start.x - start.width / 2) / Math.max(1, width)
            const travelY = (end.y + end.height / 2 - start.y - start.height / 2) / Math.max(1, height)
            const pull = Math.tanh(clothVelocity * 0.24) * strength
            cloth.advance(elapsed, pull, travelX, travelY)
        }
        const settling = target === 1 && cloth && !reduce.matches && tailTime < 0.45 && !cloth.atRest()
        paint(moving || Boolean(settling))
        if (target === 0) queueReturn()
        else if (moving || settling) frame = view!.requestAnimationFrame(tick)
        else last = 0
    }
    function dismiss(event?: Event) {
        event?.preventDefault()
        if (target === 0 || disposed) return
        target = 0
        if (handoff) view!.cancelAnimationFrame(handoff)
        handoff = 0
        view!.cancelAnimationFrame(frame)
        frame = 0
        if (reduce.matches || motion.value <= 0.001) { dispose(); return }
        returnStart = view!.performance.now()
        returnValue = motion.value
        returnDuration = Math.min(330, Math.max(250, 4700 / Math.sqrt(stiffness))) * Math.sqrt(Math.min(1, returnValue))
        returnSpeed = Math.max(-5 * returnValue, Math.min(2 * returnValue, motion.velocity * returnDuration / 1000))
        returnFlex = openingFlex()
        // Release modal focus, touch and wheel immediately. Only the visual
        // layer stays in the viewport, keeping the same canvas and texture.
        stage.style.zIndex = "2147483647"
        stage.setAttribute("aria-hidden", "true")
        doc.body.append(stage)
        releaseDialog()
        view!.addEventListener("paperflex:scroll-frame", queueReturn)
        queueReturn()
    }
    function resize() {
        width = stage.clientWidth; height = stage.clientHeight
        start = sourceRect(); end = targetRect()
        if (detail && target === 1) detail.sizes = `${Math.ceil(Math.max(end.width, start.width))}px`
        if (!frame && target === 1) paint(false)
    }
    function stopScroll(event: Event) {
        if (event.type === "wheel" && (event as WheelEvent).ctrlKey) return
        if (event.type === "touchmove" && (event as TouchEvent).touches.length > 1) return
        event.preventDefault()
    }
    function releaseDialog() {
        if (!dialog.open) return
        dialog.close()
        dialog.remove()
        if (trigger.isConnected && doc.activeElement !== trigger) trigger.focus({ preventScroll: true })
    }
    function dispose() {
        if (disposed) return
        disposed = true
        if (handoff) view!.cancelAnimationFrame(handoff)
        image.onload = null
        if (detail) detail.onload = null
        view!.cancelAnimationFrame(frame)
        cancelReturn?.()
        view!.removeEventListener("paperflex:scroll-frame", queueReturn)
        view!.removeEventListener("resize", resize)
        reduce.removeEventListener("change", motionPreference)
        renderer?.dispose()
        root.style.opacity = originalOpacity
        stage.remove()
        releaseDialog()
    }
    function motionPreference() {
        if (!reduce.matches) return
        view!.cancelAnimationFrame(frame)
        tick(performance.now())
    }
    close.addEventListener("click", dismiss)
    dialog.addEventListener("cancel", dismiss)
    dialog.addEventListener("keydown", event => {
        if (event.key === "Tab") focusRing(true)
        if (event.key !== "Escape") return
        event.stopPropagation()
        dismiss(event)
    })
    dialog.addEventListener("wheel", stopScroll, { passive: false })
    dialog.addEventListener("touchmove", stopScroll, { passive: false })
    view.addEventListener("resize", resize)
    reduce.addEventListener("change", motionPreference)
    watchPhoto(image)
    image.src = src
    if (detail) {
        detail.alt = ""
        detail.draggable = false
        detail.decoding = "async"
        if (poster.crossOrigin) detail.crossOrigin = poster.crossOrigin
        watchPhoto(detail)
        detail.sizes = `${Math.ceil(Math.max(end.width, start.width))}px`
        detail.srcset = poster.srcset
        detail.src = poster.src || src
    }
    // Paint from the thumbnail on the same frame the dialog opens.
    if (reduce.matches) motion.value = 1
    paint(!reduce.matches)
    // Hide the full thumbnail, including canvas children with explicit visibility.
    root.style.opacity = "0"
    if (!reduce.matches) frame = view.requestAnimationFrame(tick)
    return dispose
}

function advanceSpring(spring: Spring, target: number, elapsed: number, stiffness: number, damping: number) {
    if (Math.abs(spring.value - target) < springTolerance && Math.abs(spring.velocity) < 0.012) {
        spring.value = target
        spring.velocity = 0
        return false
    }
    const steps = Math.ceil(elapsed * 120)
    const step = elapsed / steps
    for (let i = 0; i < steps; i++) {
        const force = stiffness * (target - spring.value) - damping * spring.velocity
        spring.velocity += force * step
        spring.value += spring.velocity * step
    }
    return true
}

function releaseBend(current: number, target: number, blend: number, limit: number) {
    if (Math.abs(target) >= Math.abs(current)) return target
    const next = current + (target - current) * blend
    if (Math.abs(next - target) <= angleTolerance) return target
    return Math.sign(next) * Math.min(Math.abs(next), limit)
}

function usesIntrinsicSize(size: React.CSSProperties["width"]) {
    return size == null || size === "auto" || size === "fit-content" || size === "max-content" || size === "min-content"
}

const entranceCSS = `
.paper-flex-entrance-pending { visibility: hidden }
@media (prefers-reduced-motion: reduce) { .paper-flex-entrance-pending { visibility: visible } }
@media (max-width: 767px) { .paper-flex-entrance-desktop-only { visibility: visible } }
`

function playClothEntrance(
    frame: HTMLDivElement, img: HTMLImageElement, fit: Props["fit"], radius: number,
    mobile: boolean, delay: number, spring: { stiffness: number; damping: number; mass: number }, onFinish: () => void,
) {
    const springSettings = {
        stiffness: Math.max(20, spring.stiffness),
        damping: Math.max(5, spring.damping),
        mass: Math.max(0.1, spring.mass),
    }
    const ratio = springSettings.damping / (2 * Math.sqrt(springSettings.stiffness * springSettings.mass))
    const overshoot = ratio < 1 ? Math.exp(-Math.PI * ratio / Math.sqrt(1 - ratio * ratio)) : 0
    const entranceMotion = {
        duration: springDuration(springSettings), spring: springSettings,
        swing: 0.55, curl: 0.55, lag: 0.65, overshoot,
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const narrow = matchMedia("(max-width: 767px)")
    let canvas: HTMLCanvasElement | undefined
    let renderer: ReturnType<typeof makeClothRenderer>
    let drawFrame = 0
    let delayTimer = 0
    let disposed = false
    let visible = false
    let loading = false
    let finishing = false
    let cancelSetup: (() => void) | undefined
    let sizeObserver: ResizeObserver | undefined

    function stopRendering() {
        cancelAnimationFrame(drawFrame)
        cancelSetup?.()
        cancelSetup = undefined
        if (sizeObserver) {
            sizeObserver.disconnect()
            sizeObserver = undefined
            activeClothEntrances--
            scheduleGpuWork()
        }
    }

    function finish() {
        if (disposed || finishing) return
        finishing = true
        stopRendering()
        window.clearTimeout(delayTimer)
        img.style.visibility = "visible"
        if (!canvas) {
            onFinish()
            return
        }
        // The poster is already decoded. Keep the final flat mesh over it for a paint.
        drawFrame = requestAnimationFrame(() => {
            drawFrame = requestAnimationFrame(() => {
                canvas?.remove()
                onFinish()
            })
        })
    }

    function disabled() {
        return reduce.matches || (!mobile && narrow.matches)
    }

    async function start() {
        if (!visible || delayTimer || loading || cancelSetup || canvas || disposed || finishing || !img.complete) return
        if (!img.naturalWidth || disabled()) {
            finish()
            return
        }
        loading = true
        const url = img.currentSrc || img.src
        const prepared = canReusePhoto(img, url) ? Promise.resolve(img) : prepareImage({ src: url })
        const [photo] = await Promise.all([prepared, img.decode().catch(() => undefined)])
        if (disposed || finishing) return
        loading = false
        if (!visible || delayTimer) return
        if (!photo) {
            finish()
            return
        }
        const setup = () => {
            cancelSetup = undefined
            if (!visible || disposed || finishing) return
            if (url !== (img.currentSrc || img.src)) {
                ready()
                return
            }
            prepareEntrance(photo)
        }
        pendingEntranceWork.add(setup)
        cancelSetup = () => { pendingEntranceWork.delete(setup) }
        scheduleGpuWork()
    }

    function prepareEntrance(photo: HTMLImageElement) {
        const width = frame.clientWidth, height = frame.clientHeight
        const box = frame.getBoundingClientRect()
        if (!width || !height || !box.width || !box.height) {
            finish()
            return
        }
        const doc = document.documentElement
        const xScale = width / box.width, yScale = height / box.height
        const side = Math.max(0, Math.min(width * 0.12, box.left * xScale, (doc.clientWidth - box.right) * xScale))
        const bottomRoom = (doc.scrollHeight - box.bottom - window.scrollY) * yScale
        const bottom = Math.max(0, Math.min(height * (0.06 + entranceMotion.overshoot / 0.62), bottomRoom))
        const concurrent = activeClothEntrances + pendingEntranceWork.size + 1
        const pixelBudget = Math.max(450_000, 1_500_000 / Math.sqrt(concurrent))
        const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(pixelBudget / ((width + 2 * side) * (height + bottom))))
        const viewport = {
            width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)),
            padX: Math.round(side * scale), padBottom: Math.round(bottom * scale),
        }
        const source = clothSource(photo, viewport.width, viewport.height, fit, "transparent", radius * scale)
        function surface() {
            const node = document.createElement("canvas")
            node.setAttribute("aria-hidden", "true")
            node.dataset.paperFlexReveal = ""
            Object.assign(node.style, {
                position: "absolute", left: -side + "px", top: "0px", zIndex: "1",
                width: width + 2 * side + "px", height: height + bottom + "px", pointerEvents: "none",
            })
            canvas?.remove()
            frame.appendChild(node)
            canvas = node
            return node
        }
        renderer = makeClothRenderer(surface(), {
            columns: Math.max(12, Math.min(24, Math.ceil(viewport.width / 24))),
            rows: Math.max(16, Math.min(30, Math.ceil(viewport.height / 20))),
        })
        const gpu = renderer?.prepare(source, viewport) ? renderer : null
        let fallback: ReturnType<typeof makeClothFallback> | undefined
        let context: CanvasRenderingContext2D | null
        let startTime: number | undefined
        sizeObserver = new ResizeObserver(() => {
            if (frame.clientWidth !== width || frame.clientHeight !== height) finish()
        })
        activeClothEntrances++
        sizeObserver.observe(frame)
        function draw(time: number) {
            startTime ??= time
            const progress = Math.min(1, (time - startTime) / entranceMotion.duration)
            if (!gpu?.paint(progress, entranceMotion)) {
                if (!fallback) {
                    const node = surface()
                    node.width = viewport.width + 2 * viewport.padX
                    node.height = viewport.height + viewport.padBottom
                    context = node.getContext("2d")
                    fallback = makeClothFallback(source, viewport)
                }
                if (!context) {
                    finish()
                    return
                }
                context.clearRect(0, 0, context.canvas.width, context.canvas.height)
                fallback(context, progress, entranceMotion)
            }
            drawFrame = requestAnimationFrame(progress < 1 ? draw : finish)
        }
        drawFrame = requestAnimationFrame(draw)
    }

    function ready() { void start() }
    function preferenceChanged() { if (disabled()) finish() }
    const observer = new IntersectionObserver(([entry]) => {
        if (finishing || visible === entry.isIntersecting) return
        visible = entry.isIntersecting
        if (!visible) {
            window.clearTimeout(delayTimer)
            delayTimer = 0
            if (canvas) finish()
            else {
                cancelSetup?.()
                cancelSetup = undefined
            }
            return
        }
        if (delay > 0) {
            delayTimer = window.setTimeout(() => {
                delayTimer = 0
                ready()
            }, delay * 1000)
        } else {
            ready()
        }
    }, { threshold: 0.01 })
    observer.observe(frame)
    img.addEventListener("load", ready)
    img.addEventListener("error", finish)
    reduce.addEventListener("change", preferenceChanged)
    narrow.addEventListener("change", preferenceChanged)
    preferenceChanged()
    return () => {
        disposed = true
        stopRendering()
        window.clearTimeout(delayTimer)
        observer.disconnect()
        img.removeEventListener("load", ready)
        img.removeEventListener("error", finish)
        reduce.removeEventListener("change", preferenceChanged)
        narrow.removeEventListener("change", preferenceChanged)
        renderer?.dispose()
        canvas?.remove()
        img.style.visibility = ""
    }
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 640
 * @framerIntrinsicHeight 420
 */
export default function PaperFlex(input: Props) {
    const props = { ...defaults, ...input }
    const { image: inputImage, style, fit, radius, debug, link, fitImage, appear, appearDelay = defaults.appearDelay } = props
    // A bound image can carry an editor asset reference instead of a browser URL.
    const image = React.useMemo(() => {
        if (!inputImage?.src) return inputImage
        const src = inputImage.src.replace(/^data:framer\/asset-reference,(?=[\w-]+\.[\w]+(?:\?|$))/, "https://framerusercontent.com/images/")
        const srcSet = inputImage.srcSet?.includes("data:framer/asset-reference,") ? undefined : inputImage.srcSet
        return { ...inputImage, src, srcSet }
    }, [inputImage])
    const href = link?.trim() || undefined
    const layout = React.useRef<HTMLDivElement>(null)
    const root = React.useRef<HTMLDivElement>(null)
    const host = React.useRef<HTMLDivElement>(null)
    const poster = React.useRef<HTMLImageElement>(null)
    const meter = React.useRef<HTMLOutputElement>(null)
    const isStatic = useIsStaticRenderer()
    const closePreview = React.useRef<(() => void) | undefined>(undefined)
    const canOpenLightbox = Boolean(props.lightbox && image?.src && !isStatic)
    React.useEffect(() => () => {
        closePreview.current?.()
        closePreview.current = undefined
    }, [image?.src, canOpenLightbox])
    const autoWidth = usesIntrinsicSize(style?.width)
    const autoHeight = usesIntrinsicSize(style?.height)
    const sizeToPhoto = fitImage && (autoWidth || autoHeight)
    const fitWidthFromHeight = sizeToPhoto && autoWidth && !autoHeight
    const sourceImage = image?.src
    const [playedSource, setPlayedSource] = React.useState<string>()
    const [directImageSource, setDirectImageSource] = React.useState<string>()
    const framerHosted = Boolean(sourceImage && framerImageURL.test(sourceImage)
        && (!image?.srcSet || image.srcSet.split(",").every(candidate => framerImageURL.test(candidate.trim()))))
    const assetDimensions = React.useMemo(() => {
        if (!framerHosted || !sourceImage) return undefined
        const params = new URL(sourceImage).searchParams
        const width = Number(params.get("width")), height = Number(params.get("height"))
        return width > 0 && height > 0 ? { width, ratio: width / height } : undefined
    }, [framerHosted, sourceImage])
    // On a failed candidate retry the original once, without srcSet or CORS.
    const direct = directImageSource === sourceImage
    const cors = framerHosted && !direct ? "anonymous" : undefined
    const candidates = direct ? undefined : image?.srcSet
    const responsive = framerHosted && Boolean(candidates)
    const [slotWidth, setSlotWidth] = React.useState(0)
    // The editor may render a variant before it can measure its photo strip.
    const posterReady = isStatic || !responsive || slotWidth > 0
    const entrancePending = Boolean(appear && !isStatic && posterReady && sourceImage && sourceImage !== playedSource)
    const [measuredImage, setMeasuredImage] = React.useState<{ src: string; ratio: number; width: number }>()
    const [measuredHeight, setMeasuredHeight] = React.useState(0)
    const [renderHeight, setRenderHeight] = React.useState<number>()
    const recordSize = React.useCallback((element: HTMLImageElement) => {
        if (!sizeToPhoto || !sourceImage || assetDimensions || !element.naturalWidth || !element.naturalHeight) return
        const ratio = element.naturalWidth / element.naturalHeight
        const width = responsive ? 640 : element.naturalWidth
        setMeasuredImage(previous => previous?.src === sourceImage && previous.ratio === ratio && previous.width === width
            ? previous : { src: sourceImage, ratio, width })
    }, [sizeToPhoto, sourceImage, assetDimensions, responsive])
    React.useEffect(() => {
        const element = poster.current
        if (element?.complete) recordSize(element)
    }, [recordSize])

    React.useEffect(() => {
        const element = layout.current
        if (!fitWidthFromHeight || !element) return
        // Give shrink-wrapped Stacks a definite width from the resolved layout height.
        // ResizeObserver reports CSS pixels, independently of the editor's zoom.
        setMeasuredHeight(element.clientHeight)
        const observer = new ResizeObserver(([entry]) => {
            setMeasuredHeight(entry.contentRect.height)
        })
        observer.observe(element)
        return () => observer.disconnect()
    }, [fitWidthFromHeight])

    React.useLayoutEffect(() => {
        const element = layout.current
        if (!autoHeight || !element) return

        // Framer can cap its wrapper while the intrinsic image layout stays taller.
        // Measure the wrappers independently so removing the cap can expand the image again.
        const wrappers: HTMLElement[] = []
        for (let wrapper = element.parentElement; wrapper?.children.length === 1; wrapper = wrapper.parentElement) {
            wrappers.push(wrapper)
        }
        if (!wrappers.length) return

        const measure = () => {
            const naturalHeight = element.clientHeight
            const boundedHeight = wrappers.reduce((height, wrapper) => {
                const available = wrapper.clientHeight
                return available > 0 ? Math.min(height, available) : height
            }, naturalHeight)
            setRenderHeight(boundedHeight < naturalHeight ? boundedHeight : undefined)
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(element)
        for (const wrapper of wrappers) observer.observe(wrapper)
        return () => observer.disconnect()
    }, [autoHeight])

    const intrinsic = assetDimensions ?? (measuredImage?.src === sourceImage ? measuredImage : undefined)
    const ratio = intrinsic?.ratio ?? 640 / 420
    const intrinsicWidth = sizeToPhoto ? Math.min(intrinsic?.width ?? 640, 640) : 640
    const sizeStyle: React.CSSProperties = {
        width: fitWidthFromHeight && measuredHeight > 0 ? measuredHeight * ratio : autoWidth ? intrinsicWidth : style?.width,
        height: autoHeight ? (sizeToPhoto ? "max-content" : 420) : style?.height,
        aspectRatio: sizeToPhoto ? ratio : style?.aspectRatio,
    }

    React.useLayoutEffect(() => {
        const surface = root.current
        if (!responsive || !sourceImage || !surface) return
        const measure = () => {
            const width = surface.clientWidth
            if (!width) return
            // Cover may need extra pixels on the cropped axis. Round up to avoid churn during resize.
            const usefulWidth = fit === "cover" ? Math.max(width, surface.clientHeight * ratio) : width
            setSlotWidth(Math.ceil(usefulWidth / 32) * 32)
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(surface)
        return () => observer.disconnect()
    }, [responsive, sourceImage, ratio, fit])

    React.useEffect(() => {
        const frame = root.current, img = poster.current
        if (!entrancePending || !frame || !img) return
        return playClothEntrance(frame, img, fit, radius, props.mobile, appearDelay, {
            stiffness: props.appearStiffness ?? defaults.appearStiffness,
            damping: props.appearDamping ?? defaults.appearDamping,
            mass: props.appearMass ?? defaults.appearMass,
        }, () => setPlayedSource(sourceImage))
    }, [entrancePending, sourceImage, cors, fit, radius, props.mobile, appearDelay, props.appearStiffness, props.appearDamping, props.appearMass])

    React.useEffect(() => {
        const frame = root.current, mount = host.current, img = poster.current
        if (isStatic || !posterReady || entrancePending || !frame || !mount || !img || !image?.src) return
        const page: ScrollWindow = window
        const clockEvent = "paperflex:scroll-frame"
        const reduce = matchMedia("(prefers-reduced-motion: reduce)")
        const narrow = matchMedia("(max-width: 767px)")
        const maxAngle = Math.min(props.curvature, props.strength * (38 + 200 * props.sensitivity)) * Math.PI / 180
        if (maxAngle <= 0 && props.hoverStrength <= 0 && props.pokeStrength <= 0) return
        // Bound the largest perspective projection using the closest supported camera.
        const maxDepth = maxAngle > 0 && props.direction === "toward" ? 0.4 * (1 - Math.cos(maxAngle)) / maxAngle : 0
        const overscan = 1.01 / (1 - maxDepth)
        let nearby = false, disposed = false, showingCanvas = false, previousTime = 0
        let cancelFrame: (() => void) | undefined
        let cancelPreparation: (() => void) | undefined
        let releaseTimer: number | undefined, resizeTimer: number | undefined
        let viewportWidth = window.innerWidth, viewportDpr = window.devicePixelRatio
        let layoutWidth = frame.clientWidth, layoutHeight = frame.clientHeight, layoutSettlesAt = 0
        let visualScaleX = 1, visualScaleY = 1
        let motionY = NaN, motionSettlesAt = 0
        let lastTop = NaN, speed = 0, lastDraw = ""
        let lastPressAt = -Infinity
        let top = 0, bottom = 0
        let pointer: Point | undefined
        let touchStart: (Point & { id: number }) | undefined
        let poke: (Point & { pressedAt: number; startedAt?: number }) | undefined
        let hoverTarget = { x: 0.5, y: 0.5 }
        const hoverX = { value: 0.5, velocity: 0 }
        const hoverY = { value: 0.5, velocity: 0 }
        const pressure = { value: 0, velocity: 0 }
        let renderer: Renderer | null = null
        let canvas: HTMLCanvasElement | null = null, loading: HTMLImageElement | null = null
        let requestedTier = 0, installedTier = 0
        let sourceUrl = "", sourceSet = "", sourceWidth = 0, sourceDensity = 1
        const enabled = () => !reduce.matches && (props.mobile || !narrow.matches) && !document.hidden
        const resetDeformation = () => {
            pressure.value = 0; pressure.velocity = 0
            poke = undefined
            touchStart = undefined
        }
        function flat() {
            if (!showingCanvas) return
            showingCanvas = false
            img!.style.opacity = "1"
            if (canvas) canvas.style.visibility = "hidden"
            mount!.style.inset = "0"
        }
        function setPixels(element: HTMLElement, property: "top" | "bottom" | "left" | "right" | "width" | "height", value: number) {
            const next = Math.round(value * 64) / 64 + "px"
            if (element.style[property] !== next) element.style[property] = next
        }
        function release() {
            window.clearTimeout(releaseTimer); releaseTimer = undefined
            window.clearTimeout(resizeTimer); resizeTimer = undefined
            cancelFrame?.(); cancelFrame = undefined
            cancelPreparation?.(); cancelPreparation = undefined
            flat()
            if (meter.current) meter.current.textContent = "Static image"
            if (loading) { loading.onload = null; loading.onerror = null; loading = null }
            if (canvas) canvas.removeEventListener("webglcontextlost", lost)
            renderer?.dispose(); renderer = null
            canvas?.remove(); canvas = null
            requestedTier = 0; installedTier = 0
            speed = 0; lastTop = NaN; previousTime = 0; lastDraw = ""
            top = 0; bottom = 0
            resetDeformation()
        }
        function lost() { flat(); release() }
        function wake() {
            if (disposed || !nearby || document.hidden || cancelFrame) return
            if (page.__paperFlexScrollClock) {
                cancelFrame = page.__paperFlexScrollClock.enqueue(update)
            } else {
                cancelFrame = queueClothFrame(update)
            }
        }
        function wakeAfterScroll() {
            // Also migrate a pending callback when the wrapper mounts or unmounts.
            cancelFrame?.()
            cancelFrame = undefined
            wake()
        }
        function resizeViewport() {
            const width = window.innerWidth, dpr = window.devicePixelRatio
            if (width !== viewportWidth || dpr !== viewportDpr) {
                viewportWidth = width; viewportDpr = dpr
                viewportSettlesAt = performance.now() + 150
                deferGpuUntil = Math.max(deferGpuUntil, viewportSettlesAt)
            }
            wake()
        }
        function movePointer(event: PointerEvent) {
            if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
            pointer = { x: event.clientX, y: event.clientY }
            scheduleGpuWork()
            wake()
        }
        function leavePointer() {
            if (!pointer) return
            pointer = undefined
            wake()
        }
        function startPoke(event: PointerEvent) {
            const box = frame!.getBoundingClientRect()
            if (!box.width || !box.height) return
            const x = (event.clientX - box.left) / box.width
            const y = (event.clientY - box.top) / box.height
            if (x < 0 || x > 1 || y < 0 || y > 1) return
            poke = { x, y, pressedAt: performance.now() }
            wake()
        }
        function pressPointer(event: PointerEvent) {
            // Give the Framer variant spring time to get underway even when other cards are warming up.
            if (!event.isPrimary || event.button !== 0) return
            lastPressAt = performance.now()
            deferGpuUntil = lastPressAt + 420
            if (props.pokeStrength <= 0 || !enabled()) return
            if (event.pointerType === "touch") {
                touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY }
            } else {
                startPoke(event)
            }
        }
        function releasePointer(event: PointerEvent) {
            if (touchStart?.id !== event.pointerId) return
            const { x, y } = touchStart
            touchStart = undefined
            if (enabled() && Math.hypot(event.clientX - x, event.clientY - y) <= 10) startPoke(event)
        }
        function cancelPointer(event: PointerEvent) {
            if (touchStart?.id === event.pointerId) touchStart = undefined
            leavePointer()
        }
        function installTexture(photo: HTMLImageElement, bitmap: ImageBitmap | undefined, done: () => void) {
            let surface: HTMLCanvasElement | undefined
            let setup: ReturnType<typeof makeRenderer> | undefined
            const isPriority = () => !!pointer || performance.now() - lastPressAt < 800
            let cancelWork = queueGpuWork(run, isPriority)
            function run() {
                if (disposed || !nearby || !enabled()) { done(); return }
                if (renderer && bitmap) {
                    if (renderer.replaceTexture(bitmap)) {
                        installedTier = Math.max(bitmap.width, bitmap.height)
                        lastDraw = ""
                    }
                } else if (!renderer) {
                    if (!surface) {
                        surface = document.createElement("canvas")
                        setup = makeRenderer(surface, photo, bitmap ?? photo, overscan)
                    }
                    const step = setup!.next()
                    if (step.done !== true) { cancelWork = queueGpuWork(run, isPriority); return }
                    renderer = step.value
                    if (renderer) {
                        installedTier = bitmap ? Math.max(bitmap.width, bitmap.height) : Math.max(photo.naturalWidth, photo.naturalHeight)
                        surface.style.cssText = "position:absolute;visibility:hidden;pointer-events:none"
                        mount!.appendChild(surface)
                        surface.addEventListener("webglcontextlost", lost)
                        canvas = surface
                    }
                }
                done()
                wake()
            }
            return () => { cancelWork(); setup?.return(null) }
        }
        function loadCompatibleImage(url: string) {
            const loader = new Image()
            loading = loader
            loader.crossOrigin = "anonymous"
            loader.onload = () => {
                if (!disposed && loader === loading && nearby && enabled()) {
                    requestedTier = Math.max(loader.naturalWidth, loader.naturalHeight)
                    const cancel = installTexture(loader, undefined, () => { cancel(); cancelPreparation = undefined })
                    cancelPreparation = cancel
                }
            }
            loader.onerror = wake
            loader.src = url
        }
        function requestTexture(photo: HTMLImageElement, url: string, size: ReturnType<typeof textureSize>) {
            if (size.tier <= requestedTier || cancelPreparation) return
            const previousTier = requestedTier
            requestedTier = size.tier
            const lease = acquireTexture(photo, url, size)
            let inProgress = true
            let cancelInstall: (() => void) | undefined
            const finish = () => {
                inProgress = false
                cancelInstall?.()
                lease.release()
                cancelPreparation = undefined
                // A queued upgrade can be skipped when the card scrolls out of range.
                if (!nearby) requestedTier = previousTier
            }
            cancelPreparation = finish
            const ready = (bitmap: ImageBitmap | null) => {
                if (!inProgress) return
                if (disposed || !nearby || !enabled()) { finish(); return }
                if (!bitmap) {
                    finish()
                    if (!renderer) loadCompatibleImage(url)
                    return
                }
                cancelInstall = installTexture(photo, bitmap, finish)
            }
            if (lease.bitmap) ready(lease.bitmap)
            else void lease.ready.then(ready)
        }
        function update(now: number, commit: (work: () => void) => void = work => work()) {
            cancelFrame = undefined
            if (disposed || !enabled()) { commit(release); return }
            if (!nearby) return
            const remaining = Math.max(viewportSettlesAt, layoutSettlesAt) - performance.now()
            if (remaining > 0) {
                // Let Framer's size transition finish on the native image before resizing the GPU surface.
                lastDraw = ""; lastTop = NaN; previousTime = 0; speed = 0
                top = 0; bottom = 0
                pressure.value = 0; pressure.velocity = 0
                commit(flat)
                if (resizeTimer === undefined) {
                    resizeTimer = window.setTimeout(() => { resizeTimer = undefined; wake() }, remaining)
                }
                return
            }
            const box = frame!.getBoundingClientRect()
            // Framer can transform the card during a variant transition. The canvas
            // lives inside the same transform, so its dimensions must be local.
            const width = frame!.clientWidth, height = frame!.clientHeight
            if (width && height && box.width && box.height) {
                const scaleX = box.width / width, scaleY = box.height / height
                if (Math.abs(scaleX - visualScaleX) > 0.02 || Math.abs(scaleY - visualScaleY) > 0.02) {
                    visualScaleX = scaleX; visualScaleY = scaleY
                    layoutSettlesAt = performance.now() + 100
                    lastDraw = ""
                    commit(flat)
                    wake()
                    return
                }
            }
            const vh = window.innerHeight
            const photo = img!
            const url = photo.currentSrc || photo.src
            let demand: ReturnType<typeof textureSize> | undefined
            if (photo.naturalWidth && photo.naturalHeight) {
                if (url !== sourceUrl || photo.srcset !== sourceSet || photo.naturalWidth !== sourceWidth) {
                    sourceUrl = url; sourceSet = photo.srcset; sourceWidth = photo.naturalWidth
                    sourceDensity = textureDensity(photo, url)
                }
                demand = textureSize(photo, width, height, overscan, props.fit, sourceDensity)
            }
            const onscreen = width > 0 && height > 0 && box.width > 0 && box.height > 0
                && box.bottom > 0 && box.top < vh && box.right > 0 && box.left < window.innerWidth
            // Framer's parent slide moves the card independently of the document scroll.
            // Keep the inexpensive image visible until that movement has settled.
            if (onscreen) {
                const y = box.top + window.scrollY
                if (!Number.isFinite(motionY) || Math.abs(y - motionY) > 0.5) {
                    motionY = y
                    motionSettlesAt = now + 150
                }
                if (now < motionSettlesAt) {
                    commit(() => {
                        cancelPreparation?.()
                        cancelPreparation = undefined
                        requestedTier = installedTier
                        flat()
                        lastDraw = ""
                    })
                    wake()
                    return
                }
            } else {
                motionY = NaN; motionSettlesAt = 0
            }
            if (onscreen && !cancelPreparation && !loading && photo.complete && demand) {
                if (typeof createImageBitmap === "function") {
                    const size = demand
                    if (size.tier > requestedTier) commit(() => {
                        if (cancelPreparation || disposed || !nearby) return
                        const isPriority = () => !!pointer || performance.now() - lastPressAt < 800
                        const cancel = queueGpuWork(() => {
                            cancelPreparation = undefined
                            const currentBox = frame!.getBoundingClientRect()
                            if (!disposed && nearby && currentBox.bottom > 0 && currentBox.top < window.innerHeight
                                && currentBox.right > 0 && currentBox.left < window.innerWidth) {
                                if (url === (photo.currentSrc || photo.src)) requestTexture(photo, url, size)
                                else wake()
                            }
                        }, isPriority)
                        cancelPreparation = cancel
                    })
                } else if (!renderer) commit(() => loadCompatibleImage(url))
            }
            if (!onscreen) {
                lastTop = NaN; speed = 0; previousTime = 0; lastDraw = ""
                top = 0; bottom = 0
                resetDeformation()
                commit(() => {
                    flat()
                    if (meter.current && meter.current.textContent !== "Static image") meter.current.textContent = "Static image"
                })
                return
            }
            const dt = previousTime ? Math.max(1, now - previousTime) : 16
            previousTime = now
            if (props.sensitivity > 0 || debug) {
                const instantaneous = Number.isFinite(lastTop) ? Math.min(5, Math.abs(box.top-lastTop)/Math.min(dt,50)) : 0
                speed += (instantaneous-speed) * (1-Math.exp(-dt/(instantaneous > speed ? 40 : props.damping)))
                lastTop = box.top
            }
            // A short card uses a shorter approach, even with a wide viewport activation range.
            const band = Math.max(1, Math.min(vh * props.range / 100, box.height * 0.6))
            const topGap = box.top
            const bottomGap = vh - box.bottom
            const centerOffset = (box.top + box.height/2 - vh/2) / vh
            const amplitude = Math.min(props.curvature, props.strength*(38 + 40*speed*props.sensitivity))
            const signed = amplitude * Math.PI/180 * (props.direction === "away" ? -1 : 1)
            const targetTop = signed * smooth(1 - topGap / band) * smooth(-centerOffset / 0.15)
            const targetBottom = signed * smooth(1 - bottomGap / band) * smooth(centerOffset / 0.15)
            // A new curl follows the edge directly. A decreasing curl sheds about 95% of the
            // remaining bend over Flatten Time, with a small extra distance for the release.
            const blend = props.flattenTime > 0 ? 1-Math.exp(-3*Math.min(dt,34)/props.flattenTime) : 1
            const releaseBand = band + Math.min(48, band * 0.25)
            const magnitude = Math.abs(signed)
            top = releaseBend(top, targetTop, blend, magnitude * smooth(1 - topGap / releaseBand))
            bottom = releaseBend(bottom, targetBottom, blend, magnitude * smooth(1 - bottomGap / releaseBand))
            let deformationAnimating = false
            let dentX = 0.5, dentY = 0.5, depth = 0
            if (props.hoverStrength > 0 && (pointer || pressure.value || pressure.velocity)) {
                const pressed = pointer !== undefined && pointer.x >= box.left && pointer.x <= box.right
                    && pointer.y >= box.top && pointer.y <= box.bottom
                if (pointer && pressed) {
                    hoverTarget = { x: (pointer.x-box.left)/box.width, y: (pointer.y-box.top)/box.height }
                    if (pressure.value === 0 && pressure.velocity === 0) {
                        hoverX.value = hoverTarget.x; hoverX.velocity = 0
                        hoverY.value = hoverTarget.y; hoverY.velocity = 0
                    }
                }
                const elapsed = Math.min(dt, 34) / 1000
                const { hoverStiffness, hoverDamping } = props
                const movingX = advanceSpring(hoverX, hoverTarget.x, elapsed, hoverStiffness, hoverDamping)
                const movingY = advanceSpring(hoverY, hoverTarget.y, elapsed, hoverStiffness, hoverDamping)
                const changingPressure = advanceSpring(pressure, pressed ? 1 : 0, elapsed, hoverStiffness, hoverDamping)
                depth = Math.min(1, Math.max(0, pressure.value)) * props.hoverStrength * 0.16
                dentX = Math.max(0, Math.min(1, hoverX.value))
                dentY = Math.max(0, Math.min(1, hoverY.value))
                deformationAnimating = changingPressure || (depth > springTolerance && (movingX || movingY))
            }
            const readyToDraw = renderer && canvas && demand && installedTier >= demand.required
            if (poke && readyToDraw) {
                // Let an already queued texture finish before playing the impulse.
                if (poke.startedAt === undefined && now - poke.pressedAt < 850) poke.startedAt = now
                const age = now - (poke.startedAt ?? -Infinity)
                if (age < pokeAttack + pokeRelease) {
                    const impact = age < pokeAttack ? smooth(age / pokeAttack) : 1 - smooth((age - pokeAttack) / pokeRelease)
                    const weight = impact * props.pokeStrength * 0.16
                    const towardPress = smooth(impact)
                    dentX += (poke.x - dentX) * (depth > 0 ? towardPress : 1)
                    dentY += (poke.y - dentY) * (depth > 0 ? towardPress : 1)
                    depth += weight
                    deformationAnimating = true
                } else {
                    poke = undefined
                }
            }
            depth = Math.min(depth, 0.25) * Math.min(width, height) / height
            const dent: [number, number, number] = depth > springTolerance ? [dentX, dentY, depth] : [0, 0, 0]
            if (debug && meter.current) {
                const label = renderer
                    ? "Top "+Math.round(top*180/Math.PI)+"° · Bottom "+Math.round(bottom*180/Math.PI)+"° · "+speed.toFixed(2)+" px/ms"
                    : "Static image"
                commit(() => {
                    if (meter.current && meter.current.textContent !== label) meter.current.textContent = label
                })
            }
            // Keep the native photo visible while a resize or an expansion needs a sharper texture.
            if (renderer && canvas && demand && installedTier >= demand.required
                && (Math.abs(top)+Math.abs(bottom)>angleTolerance || dent[2] > 0)) {
                // Leave room for perspective while keeping transparent overscan out of the scrollable layout.
                const padX = width*(overscan-1)/2, padY = height*(overscan-1)/2
                const localX = width / box.width, localY = height / box.height
                const doc = document.documentElement
                const leftRoom = Math.min(padX, Math.max(0, box.left * localX))
                const rightRoom = Math.min(padX, Math.max(0, (doc.clientWidth-box.right) * localX))
                // Use document bounds so the clipping box stays fixed as the card scrolls.
                const topRoom = Math.min(padY, Math.max(0, (box.top+window.scrollY) * localY))
                const bottomRoom = Math.min(padY, Math.max(0, (doc.scrollHeight-box.bottom-window.scrollY) * localY))
                const signature = [width,height,top.toFixed(4),bottom.toFixed(4),...dent.map(value => value.toFixed(4)),window.devicePixelRatio].join("/")
                const surface = canvas, draw = renderer.draw
                commit(() => {
                    setPixels(mount!, "top", -topRoom)
                    setPixels(mount!, "bottom", -bottomRoom)
                    setPixels(mount!, "left", -leftRoom)
                    setPixels(mount!, "right", -rightRoom)
                    setPixels(surface, "top", topRoom-padY)
                    setPixels(surface, "height", overscan*height)
                    setPixels(surface, "left", leftRoom-padX)
                    setPixels(surface, "width", overscan*width)
                    if (signature !== lastDraw && !draw(width,height,top,bottom,dent,props)) {
                        flat()
                        lastDraw = ""
                        return
                    }
                    lastDraw = signature
                    if (!showingCanvas) {
                        showingCanvas = true
                        surface.style.visibility = "visible"
                        img!.style.opacity = "0"
                    }
                })
            } else {
                lastDraw = ""
                commit(flat)
            }
            if (speed > 0.001 || (renderer && (top !== targetTop || bottom !== targetBottom || deformationAnimating))) wake()
        }
        const observer = new IntersectionObserver(([entry]) => {
            nearby = entry.isIntersecting
            if (nearby) {
                window.clearTimeout(releaseTimer); releaseTimer = undefined
                wake()
            } else if (renderer) {
                // Keep a recently used surface briefly so a fast reversal can reuse it.
                flat(); speed = 0; lastTop = NaN; previousTime = 0; lastDraw = ""
                top = 0; bottom = 0
                resetDeformation()
                releaseTimer = window.setTimeout(release, 800)
            } else release()
        }, { rootMargin: "360px 0px" })
        const resize = new ResizeObserver(() => {
            const width = frame.clientWidth, height = frame.clientHeight
            if (width === layoutWidth && height === layoutHeight) return
            layoutWidth = width; layoutHeight = height
            if (renderer) {
                layoutSettlesAt = performance.now() + 100
                flat()
            }
            wake()
        })
        const visibility = () => { if (document.hidden) release(); else wake() }
        observer.observe(frame); resize.observe(frame)
        frame.addEventListener("pointerdown", pressPointer, { passive:true })
        if (props.pokeStrength > 0) frame.addEventListener("pointerup", releasePointer, { passive:true })
        if (props.hoverStrength > 0 || props.pokeStrength > 0) frame.addEventListener("pointercancel", cancelPointer)
        if (props.hoverStrength > 0) {
            frame.addEventListener("pointerenter", movePointer, { passive:true })
            frame.addEventListener("pointermove", movePointer, { passive:true })
            frame.addEventListener("pointerleave", leavePointer)
            window.addEventListener("blur", leavePointer)
        }
        window.addEventListener("scroll", wake, { passive:true, capture:true })
        window.addEventListener(clockEvent, wakeAfterScroll)
        window.addEventListener("resize", resizeViewport)
        document.addEventListener("visibilitychange", visibility)
        img.addEventListener("load", wake)
        reduce.addEventListener("change", wake); narrow.addEventListener("change", wake)
        return () => {
            disposed = true; release(); observer.disconnect(); resize.disconnect()
            frame.removeEventListener("pointerdown", pressPointer)
            frame.removeEventListener("pointerup", releasePointer)
            frame.removeEventListener("pointerenter", movePointer)
            frame.removeEventListener("pointermove", movePointer)
            frame.removeEventListener("pointerleave", leavePointer)
            frame.removeEventListener("pointercancel", cancelPointer)
            window.removeEventListener("blur", leavePointer)
            window.removeEventListener("scroll", wake, true); window.removeEventListener("resize", resizeViewport)
            window.removeEventListener(clockEvent, wakeAfterScroll)
            document.removeEventListener("visibilitychange", visibility); img.removeEventListener("load", wake)
            reduce.removeEventListener("change", wake); narrow.removeEventListener("change", wake)
        }
    }, [isStatic,posterReady,entrancePending,image?.src,cors,props.strength,props.direction,props.range,props.sensitivity,props.curvature,props.perspective,props.damping,props.flattenTime,fit,radius,props.mobile,debug,props.hoverStrength,props.hoverRadius,props.hoverStiffness,props.hoverDamping,props.hoverEdgeFlex,props.pokeStrength])

    const PhotoSurface = canOpenLightbox ? "button" : href ? "a" : "div"
    const openPreview = canOpenLightbox ? (event: React.MouseEvent<HTMLElement>) => {
        const photo = poster.current, frame = root.current
        if (!photo?.naturalWidth || !frame) return
        event.stopPropagation()
        const bounds = frame.getBoundingClientRect()
        if (!bounds.width || !bounds.height) return
        const press = event.detail === 0 ? { x: 0.5, y: 0.5 } : {
            x: (event.clientX - bounds.left) / bounds.width,
            y: (event.clientY - bounds.top) / bounds.height,
        }
        closePreview.current?.()
        closePreview.current = openClothLightbox(event.currentTarget, photo, frame, props, press, event.detail === 0)
    } : undefined
    const surfaceHeight = autoHeight && renderHeight !== undefined ? renderHeight : "100%"
    return <div ref={layout} style={{ display:"inline-block",verticalAlign:"top",position:"relative", ...style, ...sizeStyle, overflow:"visible" }}>
        <div ref={root} style={{ position:"absolute",inset:"0 0 auto",height:surfaceHeight,overflow:"visible" }}>
            {entrancePending && <style>{entranceCSS}</style>}
            <PhotoSurface href={canOpenLightbox ? undefined : href} type={canOpenLightbox ? "button" : undefined}
                aria-label={canOpenLightbox ? (image?.alt ? `Enlarge photograph: ${image.alt}` : "Enlarge photograph")
                    : href && !image?.alt?.trim() ? "View photograph" : undefined}
                aria-haspopup={canOpenLightbox ? "dialog" : undefined} onClick={openPreview}
                style={{display:"block",position:"absolute",inset:0,textDecoration:"none",color:"inherit",
                    ...(canOpenLightbox ? {width:"100%",height:"100%",border:0,padding:0,background:"none",cursor:"zoom-in"} : {})}}>
                {image?.src ? <img key={cors ?? "direct"} ref={poster} crossOrigin={cors}
                    loading={responsive && !isStatic ? "lazy" : undefined}
                    sizes={responsive && posterReady ? `${slotWidth || 512}px` : undefined}
                    srcSet={posterReady ? candidates : undefined} src={posterReady ? image.src : undefined}
                    alt={image.alt || ""} draggable={false} decoding="async"
                    className={entrancePending ? "paper-flex-entrance-pending" + (props.mobile ? "" : " paper-flex-entrance-desktop-only") : undefined}
                    onLoad={event => recordSize(event.currentTarget)}
                    onError={cors || candidates ? () => setDirectImageSource(sourceImage) : undefined}
                    style={{display:"block",width:"100%",height:"100%",objectFit:fit,borderRadius:radius}} />
                    : <div style={{height:"100%",background:"#ddd",borderRadius:radius,display:"grid",placeItems:"center"}}>Choose an image</div>}
                <div ref={host} aria-hidden="true" style={{position:"absolute",inset:0,overflow:"clip",pointerEvents:"none"}} />
            </PhotoSurface>
            {debug && <output aria-hidden="true" ref={meter} style={{position:"absolute",left:8,top:8,color:"white",background:"#222",padding:5,font:"11px monospace",pointerEvents:"none"}}>Static image</output>}
        </div>
    </div>
}
PaperFlex.displayName = "Cloth Flex"
PaperFlex.defaultProps = defaults

// Categories only filter the panel. Keep every setting on its original prop
// so existing instances, overrides and bindings continue to work.
const hideAdvanced = (props: Pick<Props, "advancedSettings">) => !props.advancedSettings
const hideImageSettings = (props: Props) => !props.advancedSettings || (props.advancedCategory ?? "image") !== "image"
const hideScrollSettings = (props: Props) => !props.advancedSettings || props.advancedCategory !== "scroll"
const hideHoverSettings = (props: Props) => !props.advancedSettings || props.advancedCategory !== "hover"
const hideAppearSettings = (props: Props) => !props.advancedSettings || props.advancedCategory !== "appear"
const hideLightboxSettings = (props: Props) => !props.advancedSettings || props.advancedCategory !== "lightbox"

addPropertyControls(PaperFlex, {
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    link: { type: ControlType.Link, title: "Link" },
    lightbox: { type: ControlType.Boolean, title: "Lightbox", defaultValue: defaults.lightbox },
    appear: { type: ControlType.Boolean, title:"Appear Effect", defaultValue:defaults.appear },
    advancedSettings: {
        type: ControlType.Boolean,
        title: "Advanced Settings",
        defaultValue: defaults.advancedSettings,
        description: "Cloth Flex by [Ken Studio](https://kenstudio.co).",
    },
    advancedCategory: {
        type: ControlType.Enum, title: "Category", hidden: hideAdvanced,
        options: ["image", "scroll", "hover", "appear", "lightbox"],
        optionTitles: ["Image & Mobile", "Scroll", "Hover & Press", "Appear", "Lightbox"],
        defaultValue: defaults.advancedCategory,
    },

    mobile: { type: ControlType.Boolean, title:"Enable on Mobile", defaultValue:defaults.mobile, hidden: hideImageSettings },
    fit: { type: ControlType.Enum, title:"Object Fit", options:["cover","contain"],defaultValue:defaults.fit, hidden: hideImageSettings },
    fitImage: { type: ControlType.Boolean, title:"Fit Image", defaultValue:defaults.fitImage, hidden: hideImageSettings },
    radius: { type: ControlType.Number, title:"Border Radius", min:0,max:160,step:1,unit:"px",defaultValue:defaults.radius, hidden: hideImageSettings },

    strength: { type: ControlType.Number, title: "Bend Strength", min:0,max:2,step:0.05,defaultValue:defaults.strength, hidden: hideScrollSettings },
    direction: { type: ControlType.Enum, title:"Bend Direction", options:["toward","away"], optionTitles:["Toward Camera","Away From Camera"], defaultValue:defaults.direction, hidden: hideScrollSettings },
    range: { type: ControlType.Number, title:"Activation Range", min:5,max:45,step:1,unit:"%",defaultValue:defaults.range, hidden: hideScrollSettings },
    sensitivity: { type: ControlType.Number, title:"Velocity Sensitivity", min:0,max:2,step:0.05,defaultValue:defaults.sensitivity, hidden: hideScrollSettings },
    curvature: { type: ControlType.Number, title:"Maximum Curvature", min:0,max:85,step:1,unit:"°",defaultValue:defaults.curvature, hidden: hideScrollSettings },
    perspective: { type: ControlType.Number, title:"Perspective", min:300,max:2400,step:10,unit:"px",defaultValue:defaults.perspective, hidden: hideScrollSettings },
    damping: { type: ControlType.Number, title:"Damping", min:60,max:700,step:10,unit:"ms",defaultValue:defaults.damping, hidden: hideScrollSettings },
    flattenTime: { type: ControlType.Number, title:"Flatten Time", min:0,max:1200,step:20,unit:"ms",defaultValue:defaults.flattenTime, hidden: hideScrollSettings },

    hoverStrength: { type: ControlType.Number, title:"Hover Strength", min:0,max:1,step:0.05,defaultValue:defaults.hoverStrength, hidden: hideHoverSettings },
    pokeStrength: { type: ControlType.Number, title:"Poke Strength", min:0,max:1,step:0.05,defaultValue:defaults.pokeStrength, hidden: hideHoverSettings },
    hoverEdgeFlex: { type: ControlType.Number, title:"Hover Edge Flex", min:0,max:100,step:1,unit:"%",defaultValue:defaults.hoverEdgeFlex, hidden: hideHoverSettings },
    hoverRadius: { type: ControlType.Number, title:"Deformation Radius", min:12,max:65,step:1,unit:"%",defaultValue:defaults.hoverRadius, hidden: hideHoverSettings },
    hoverStiffness: { type: ControlType.Number, title:"Hover Stiffness", min:80,max:400,step:10,defaultValue:defaults.hoverStiffness, hidden: hideHoverSettings },
    hoverDamping: { type: ControlType.Number, title:"Hover Damping", min:16,max:50,step:1,defaultValue:defaults.hoverDamping, hidden: hideHoverSettings },

    appearDelay: { type: ControlType.Number, title:"Appear Delay", min:0,max:5,step:0.05,unit:"s",
        defaultValue:defaults.appearDelay, hidden: hideAppearSettings },
    appearStiffness: { type: ControlType.Number, title:"Appear Stiffness", min:20,max:1000,step:1,
        defaultValue:defaults.appearStiffness, hidden: hideAppearSettings },
    appearDamping: { type: ControlType.Number, title:"Appear Damping", min:5,max:100,step:1,
        defaultValue:defaults.appearDamping, hidden: hideAppearSettings },
    appearMass: { type: ControlType.Number, title:"Appear Mass", min:0.1,max:5,step:0.1,
        defaultValue:defaults.appearMass, hidden: hideAppearSettings },

    lightboxPadding: { type: ControlType.Number, title: "Lightbox Padding", min:0,max:240,step:4,unit:"px",defaultValue:defaults.lightboxPadding,
        hidden: hideLightboxSettings },
    phonePadding: { type: ControlType.Number, title: "Phone Padding", min:0,max:240,step:4,unit:"px",defaultValue:defaults.phonePadding,
        hidden: hideLightboxSettings },
    lightboxFlex: { type: ControlType.Number, title: "Lightbox Flex", min:0,max:100,step:5,unit:"%",defaultValue:defaults.lightboxFlex,
        hidden: hideLightboxSettings },
    lightboxBackground: { type: ControlType.Color, title: "Lightbox Background", defaultValue: defaults.lightboxBackground,
        hidden: hideLightboxSettings },
    lightboxSpring: { type: ControlType.Object, title: "Lightbox Effect", hidden: hideLightboxSettings,
        controls: {
            stiffness: { type: ControlType.Number, title: "Stiffness", min:50,max:400,step:5,defaultValue:defaults.lightboxSpring.stiffness },
            damping: { type: ControlType.Number, title: "Damping", min:8,max:60,step:1,defaultValue:defaults.lightboxSpring.damping },
            mass: { type: ControlType.Number, title: "Mass", min:0.5,max:4,step:0.05,defaultValue:defaults.lightboxSpring.mass },
        },
    },
})
