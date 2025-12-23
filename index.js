const path = require('path')
const _ = require('lodash')

const GIFEncoder = require('gif-encoder-2')
const { createCanvas, loadImage } = require('@napi-rs/canvas')

const FRAMES = 10

const petGifCache = []

const defaultOptions = {
    resolution: 128,
    delay: 20,
    backgroundColor: null,
    frames: 10,
    squishFactor: 1.0,
    reverseAnimation: false,
}

module.exports = async (avatarURL, options = {}) => {
    options = _.defaults(options, defaultOptions)

    const frameCount = options.frames || FRAMES
    const canvas = createCanvas(options.resolution, options.resolution)
    const ctx = canvas.getContext('2d')

    const encoder = new GIFEncoder(options.resolution, options.resolution)
    encoder.setDelay(options.delay)
    encoder.setRepeat(0)
    encoder.setTransparency(true)
    encoder.start()

    const avatar = await loadImage(avatarURL)

    for (let i = 0; i < frameCount; i++) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        if (options.backgroundColor) {
            ctx.fillStyle = options.backgroundColor
            ctx.fillRect(0, 0, canvas.width, canvas.height)
        }

        let frameIndex = options.reverseAnimation ? (frameCount - 1 - i) : i
        const j = frameIndex < frameCount / 2 ? frameIndex : frameCount - frameIndex

        const squish = options.squishFactor
        const width = 0.8 + j * 0.02 * squish
        const height = 0.8 - j * 0.05 * squish
        const offsetX = (1 - width) * 0.5 + 0.1
        const offsetY = (1 - height) - 0.08

        const petImageIndex = Math.min(i, 9)
        if (petImageIndex == petGifCache.length) {
            petGifCache.push(await loadImage(path.resolve(__dirname, `img/pet${petImageIndex}.gif`)))
        }

        ctx.drawImage(avatar, options.resolution * offsetX, options.resolution * offsetY, options.resolution * width, options.resolution * height)
        ctx.drawImage(petGifCache[petImageIndex], 0, 0, options.resolution, options.resolution)

        encoder.addFrame(ctx)
    }

    encoder.finish()
    return encoder.out.getData()
}

module.exports.generateStream = async (avatarURL, options = {}) => {
    const buffer = await module.exports(avatarURL, options)
    const { Readable } = require('stream')
    return Readable.from(buffer)
}

module.exports.generateBase64 = async (avatarURL, options = {}) => {
    const buffer = await module.exports(avatarURL, options)
    return buffer.toString('base64')
}

module.exports.clearCache = () => {
    petGifCache.length = 0
}