# Radix Colors XCAssets

Generate an Xcode asset catalog from the Radix Colors palettes.

This repository contains a small Node.js script that converts Radix light and dark color scales into `.colorset` folders inside an `.xcassets` catalog. Each generated hue color includes a default light value and a dark-mode appearance value. The black and white alpha palettes are also generated as static overlay colors because they are designed to be the same in light and dark themes.

## Requirements

- Node.js 18 or newer
- Xcode, if you want to use the generated catalog in an Apple platform project

## Generate The Asset Catalog

Run the generator from the repository root:

```sh
node ./radix-color-to-xcassets.js
```

By default this writes all hues, all alpha hue variants, and the black/white alpha overlay colors to:

```text
./RadixColors.xcassets
```

## CLI Options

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

Supported base hues are:

```text
gray, mauve, slate, sage, olive, sand, tomato, red, ruby, crimson, pink, plum,
purple, violet, iris, indigo, blue, cyan, teal, jade, green, grass, bronze,
gold, brown, orange, amber, yellow, lime, mint, sky
```

## Using In Xcode

Add `RadixColors.xcassets` to your Xcode project, then reference colors by name. For example, the generated catalog includes names such as `gray1`, `gray12`, `grayA1`, `blue9`, `blackA6`, and `whiteA12`.

You can also copy the `RadixColor.swift` file into your project and use the `RadixColor` struct to access colors in a type-safe way. For example:

```swift
import SwiftUI

struct ContentView: View {
    var body: some View {
        ZStack {
            RadixColor.red.s9
            Text("Hello, Radix Colors!")
                .foregroundStyle(RadixColor.gray.s12)
        }
    }
}
```

## License

MIT. See [LICENSE](LICENSE).
