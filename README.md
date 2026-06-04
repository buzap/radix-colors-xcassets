# Radix Colors XCAssets

Use [Radix Colors](https://www.radix-ui.com/colors) in iOS and macOS apps with a ready-made Xcode asset catalog.

![Radix Colors palette in light and dark mode](radix-colors-screenshot.png)

This project provides:

- `RadixColors.xcassets`: a pre-converted asset catalog containing Radix light and dark color scales.
- `RadixColor.swift`: a SwiftUI convenience wrapper for accessing color scale steps as `s1` through `s12`.
- `radix-color-to-xcassets.js`: the generator script used to rebuild or customize the asset catalog.

## Download

The easiest way to use this project is to download the pre-converted asset catalog from the latest GitHub release:

https://github.com/OrchardKit/radix-colors-xcassets/releases/latest

Download the `RadixColors.xcassets` release asset, then add it to your Xcode project. If you want the Swift convenience API, also add `RadixColor.swift` to your app target.

You can also clone this repository and copy `RadixColors.xcassets` and `RadixColor.swift` directly from the repo.

## What's Included

`RadixColors.xcassets` includes all Radix base hues with 12 steps each:

```text
gray, mauve, slate, sage, olive, sand, tomato, red, ruby, crimson, pink, plum,
purple, violet, iris, indigo, blue, cyan, teal, jade, green, grass, bronze,
gold, brown, orange, amber, yellow, lime, mint, sky
```

Each color is available by its Radix-style asset name, such as `gray1`, `gray12`, `blue9`, and `tomato11`. The catalog also includes alpha variants such as `grayA1` and `blueA9`, plus the `blackA` and `whiteA` overlay scales.

Base hue colors are adaptive Xcode colors with light and dark appearances. Overlay scales use their alpha values directly.

## Use in Xcode

Add `RadixColors.xcassets` to your Xcode project, then reference colors by name:

```swift
import SwiftUI

struct ContentView: View {
    var body: some View {
        Text("Hello, Radix Colors")
            .padding()
            .background(Color("blue3"))
            .foregroundStyle(Color("blue12"))
    }
}
```

For UIKit or AppKit, use the same asset names:

```swift
let uiColor = UIColor(named: "blue9")
let nsColor = NSColor(named: "blue9")
```

## Use RadixColor.swift

Copy `RadixColor.swift` into your project to access a 12-step scale with properties instead of string names:

```swift
import SwiftUI

struct ContentView: View {
    var body: some View {
        ZStack {
            RadixColor.gray.s1

            Text("Hello, Radix Colors")
                .padding()
                .background(RadixColor.gray.s3)
                .foregroundStyle(RadixColor.gray.s12)
        }
    }
}
```

The file currently includes ready-made `gray` and `grayAlpha` scales. Add more static scales in the same extension when you want typed access to other hues:

```swift
extension RadixColor {
    public static let blue = RadixColor(namePrefix: "blue")
    public static let blueAlpha = RadixColor(namePrefix: "blueA")
}
```

Then use them as:

```swift
RadixColor.blue.s9
RadixColor.blueAlpha.s6
```

## Regenerate or Customize

You only need Node.js if you want to rebuild the asset catalog or generate a smaller custom catalog.

Requirements:

- Node.js 18 or newer
- Xcode, if you want to use the generated catalog in an Apple platform project

Run the generator from the repository root:

```sh
node ./radix-color-to-xcassets.js
```

By default this writes all hues, all alpha hue variants, and the black/white alpha overlay colors to:

```text
./RadixColors.xcassets
```

### CLI Options

```sh
node ./radix-color-to-xcassets.js [options]
```

| Option | Description | Default |
| --- | --- | --- |
| `-o, --output <path>` | Output `.xcassets` folder | `./RadixColors.xcassets` |
| `--hues <hues>` | Comma-separated base hue names to convert | All hues |
| `--alpha`, `--no-alpha` | Include alpha hue variants such as `grayA` | Included |
| `--black-white-alpha`, `--no-black-white-alpha` | Include `blackA` and `whiteA` overlay colors | Included |
| `-h, --help` | Print usage information | |

Examples:

```sh
# Generate everything into the default catalog
node ./radix-color-to-xcassets.js

# Generate only gray and blue, without alpha hue variants
node ./radix-color-to-xcassets.js --hues gray,blue --no-alpha

# Generate into a custom asset catalog
node ./radix-color-to-xcassets.js --output ./MyApp/Assets.xcassets

# Skip the static black and white overlay palettes
node ./radix-color-to-xcassets.js --no-black-white-alpha
```

## Credits

Radix Colors

- https://github.com/radix-ui/colors
- https://www.radix-ui.com/colors

## License

MIT. See [LICENSE](LICENSE).
