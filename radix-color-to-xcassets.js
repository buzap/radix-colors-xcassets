import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import * as overlayColors from './black-white-alpha.js'
import * as darkColors from './dark-colors.js'
import * as lightColors from './light-colors.js'

const defaultOutputPath = './RadixColors.xcassets'
const allHues = [
    'gray', 'mauve', 'slate', 'sage', 'olive', 'sand', 'tomato', 'red', 'ruby',
    'crimson', 'pink', 'plum', 'purple', 'violet', 'iris', 'indigo', 'blue', 'cyan',
    'teal', 'jade', 'green', 'grass', 'bronze', 'gold', 'brown', 'orange', 'amber',
    'yellow', 'lime', 'mint', 'sky'
]
const steps = Array.from({ length: 12 }, (_, index) => index + 1)

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const rootContents = {
    info: {
        author: 'xcode',
        version: 1,
    },
}

function printUsage() {
    console.log(`Usage: node radix-color-to-xcassets.js [options]

Options:
  -o, --output <path>              Output .xcassets folder (default: ${defaultOutputPath})
  --hues <hues>                    Comma-separated base hues to convert (default: all hues)
  --alpha, --no-alpha              Include alpha variants such as grayA (default: yes)
  --black-white-alpha              Include blackA and whiteA overlay colors (default: yes)
  --no-black-white-alpha           Skip blackA and whiteA overlay colors
  -h, --help                       Show this help message

Examples:
  node radix-color-to-xcassets.js
  node radix-color-to-xcassets.js --output ./Assets.xcassets --hues gray,blue --no-alpha
  node radix-color-to-xcassets.js --hues tomato --no-black-white-alpha`)
}

function readOptionValue(args, index, optionName) {
    const value = args[index + 1]

    if (value == null || value.startsWith('-')) {
        throw new Error(`Missing value for ${optionName}`)
    }

    return value
}

function normalizeBoolean(value, optionName) {
    if (value == null || value === '') {
        return true
    }

    if (['1', 'true', 'yes', 'y', 'on'].includes(value.toLowerCase())) {
        return true
    }

    if (['0', 'false', 'no', 'n', 'off'].includes(value.toLowerCase())) {
        return false
    }

    throw new Error(`Expected a boolean value for ${optionName}, got: ${value}`)
}

function parseBooleanOption(args, index, optionName) {
    const option = args[index]
    const [, inlineValue] = option.split('=')

    if (inlineValue != null) {
        return {
            nextIndex: index,
            value: normalizeBoolean(inlineValue, optionName),
        }
    }

    const nextValue = args[index + 1]

    if (nextValue != null && !nextValue.startsWith('-')) {
        return {
            nextIndex: index + 1,
            value: normalizeBoolean(nextValue, optionName),
        }
    }

    return {
        nextIndex: index,
        value: true,
    }
}

function parseHues(value) {
    const requestedHues = value.split(',').map((hue) => hue.trim()).filter(Boolean)

    if (requestedHues.length === 0) {
        throw new Error('Expected at least one hue name')
    }

    const unknownHues = requestedHues.filter((hue) => !allHues.includes(hue))

    if (unknownHues.length > 0) {
        throw new Error(`Unknown hue${unknownHues.length === 1 ? '' : 's'}: ${unknownHues.join(', ')}`)
    }

    return [...new Set(requestedHues)]
}

function parseArgs(args) {
    const options = {
        includeAlpha: true,
        includeBlackWhiteAlpha: true,
        outputPath: defaultOutputPath,
        selectedHues: allHues,
    }

    for (let index = 0; index < args.length; index += 1) {
        const arg = args[index]

        if (arg === '-h' || arg === '--help') {
            return { ...options, help: true }
        }

        if (arg === '-o' || arg === '--output') {
            options.outputPath = readOptionValue(args, index, arg)
            index += 1
            continue
        }

        if (arg.startsWith('--output=')) {
            options.outputPath = arg.slice('--output='.length)
            continue
        }

        if (arg === '--hues') {
            options.selectedHues = parseHues(readOptionValue(args, index, arg))
            index += 1
            continue
        }

        if (arg.startsWith('--hues=')) {
            options.selectedHues = parseHues(arg.slice('--hues='.length))
            continue
        }

        if (arg === '--alpha' || arg.startsWith('--alpha=')) {
            const result = parseBooleanOption(args, index, '--alpha')
            options.includeAlpha = result.value
            index = result.nextIndex
            continue
        }

        if (arg === '--no-alpha') {
            options.includeAlpha = false
            continue
        }

        if (arg === '--black-white-alpha' || arg.startsWith('--black-white-alpha=')) {
            const result = parseBooleanOption(args, index, '--black-white-alpha')
            options.includeBlackWhiteAlpha = result.value
            index = result.nextIndex
            continue
        }

        if (arg === '--no-black-white-alpha') {
            options.includeBlackWhiteAlpha = false
            continue
        }

        throw new Error(`Unknown option: ${arg}`)
    }

    if (options.outputPath.trim() === '') {
        throw new Error('Output path cannot be empty')
    }

    return options
}

function parseHexColor(hexColor) {
    const match = /^#?([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/.exec(hexColor)

    if (!match) {
        throw new Error(`Expected RRGGBB or RRGGBBAA hex color, got: ${hexColor}`)
    }

    const [red, green, blue] = match[1].match(/.{2}/g).map((component) => component.toUpperCase())
    const alpha = match[2] == null ? 255 : Number.parseInt(match[2], 16)

    return {
        alpha: (alpha / 255).toFixed(3),
        blue: `0x${blue}`,
        green: `0x${green}`,
        red: `0x${red}`,
    }
}

function parseRgbaColor(rgbaColor) {
    const match = /^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(0|1|0?\.\d+)\s*\)$/.exec(rgbaColor)

    if (!match) {
        throw new Error(`Expected rgba(red, green, blue, alpha) color, got: ${rgbaColor}`)
    }

    const [red, green, blue] = match.slice(1, 4).map((component) => Number.parseInt(component, 10))
    const alpha = Number.parseFloat(match[4])

    for (const [name, value] of Object.entries({ red, green, blue })) {
        if (value < 0 || value > 255) {
            throw new Error(`Expected ${name} component between 0 and 255, got: ${value}`)
        }
    }

    return {
        alpha: alpha.toFixed(3),
        blue: `0x${blue.toString(16).padStart(2, '0').toUpperCase()}`,
        green: `0x${green.toString(16).padStart(2, '0').toUpperCase()}`,
        red: `0x${red.toString(16).padStart(2, '0').toUpperCase()}`,
    }
}

function parseColor(color) {
    if (color.startsWith('rgba(')) {
        return parseRgbaColor(color)
    }

    return parseHexColor(color)
}

function makeColorEntry(colorValue, appearance) {
    const color = {
        'color-space': 'srgb',
        components: parseColor(colorValue),
    }

    if (appearance != null) {
        return {
            appearances: [
                {
                    appearance: 'luminosity',
                    value: appearance,
                },
            ],
            color,
            idiom: 'universal',
        }
    }

    return {
        color,
        idiom: 'universal',
    }
}

function makeAdaptiveContents(lightColor, darkColor) {
    return {
        colors: [
            makeColorEntry(lightColor),
            makeColorEntry(darkColor, 'dark'),
        ],
        info: {
            author: 'xcode',
            version: 1,
        },
    }
}

function makeStaticContents(color) {
    return {
        colors: [
            makeColorEntry(color),
        ],
        info: {
            author: 'xcode',
            version: 1,
        },
    }
}

function stringifyContents(contents) {
    return `${JSON.stringify(contents, null, 2).replace(/": /g, '" : ')}\n`
}

function colorPairFor(hue, step) {
    const isAlphaColor = hue.endsWith('A')
    const darkPaletteName = isAlphaColor ? `${hue.slice(0, -1)}DarkA` : `${hue}Dark`

    const lightPalette = lightColors[hue]
    const darkPalette = darkColors[darkPaletteName]
    const colorName = `${hue}${step}`

    if (lightPalette == null) {
        throw new Error(`Missing light palette export: ${hue}`)
    }

    if (darkPalette == null) {
        throw new Error(`Missing dark palette export: ${darkPaletteName}`)
    }

    const lightHexColor = lightPalette[colorName]
    const darkHexColor = darkPalette[colorName]

    if (lightHexColor == null) {
        throw new Error(`Missing light color: ${colorName}`)
    }

    if (darkHexColor == null) {
        throw new Error(`Missing dark color: ${colorName}`)
    }

    return { colorName, lightHexColor, darkHexColor }
}

async function writeColorSet(assetCatalogPath, colorName, contents) {
    const colorSetPath = path.join(assetCatalogPath, `${colorName}.colorset`)
    const contentsPath = path.join(colorSetPath, 'Contents.json')

    await rm(colorSetPath, { recursive: true, force: true })
    await mkdir(colorSetPath, { recursive: true })
    await writeFile(contentsPath, stringifyContents(contents))
}

async function writeRootContents(assetCatalogPath) {
    await writeFile(path.join(assetCatalogPath, 'Contents.json'), stringifyContents(rootContents))
}

async function writeAdaptiveColorSet(assetCatalogPath, colorName, lightHexColor, darkHexColor) {
    await writeColorSet(assetCatalogPath, colorName, makeAdaptiveContents(lightHexColor, darkHexColor))
}

async function writeStaticColorSet(assetCatalogPath, colorName, color) {
    await writeColorSet(assetCatalogPath, colorName, makeStaticContents(color))
}

async function main() {
    const options = parseArgs(process.argv.slice(2))

    if (options.help) {
        printUsage()
        return
    }

    const assetCatalogPath = path.resolve(process.cwd(), options.outputPath)

    await mkdir(assetCatalogPath, { recursive: true })
    await writeRootContents(assetCatalogPath)

    let writtenCount = 0

    for (const hue of options.selectedHues) {
        const hueNames = options.includeAlpha ? [hue, `${hue}A`] : [hue]

        for (const h of hueNames) {
            for (const step of steps) {
                const { colorName, lightHexColor, darkHexColor } = colorPairFor(h, step)
                await writeAdaptiveColorSet(assetCatalogPath, colorName, lightHexColor, darkHexColor)
                writtenCount += 1
            }
        }
    }

    if (options.includeBlackWhiteAlpha) {
        for (const palette of [overlayColors.blackA, overlayColors.whiteA]) {
            for (const [colorName, color] of Object.entries(palette)) {
                await writeStaticColorSet(assetCatalogPath, colorName, color)
                writtenCount += 1
            }
        }
    }

    console.log(`Wrote ${writtenCount} Radix color sets to ${assetCatalogPath}`)
}

main().catch((error) => {
    console.error(error)
    process.exitCode = 1
})
