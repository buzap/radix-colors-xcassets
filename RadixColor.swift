import SwiftUI

/// A color palette based on the Radix color system, which provides 12 shades for a given hue.
///
/// ## Use cases
///
/// There are 12 steps in each scale. Each step was designed for at least one specific use case.
///
/// This table is a simple overview of the most common use case for each step. However, there
/// are many exceptions and caveats to factor in, which are covered in further detail below.
///
/// - Step 1 - "App background"
/// - Step 2 - "Subtle background"
/// - Step 3 - "UI element background"
/// - Step 4 - "Hovered UI element background"
/// - Step 5 - "Active / Selected UI element background"
/// - Step 6 - "Subtle borders and separators"
/// - Step 7 - "UI element border and focus rings"
/// - Step 8 - "Hovered UI element border"
/// - Step 9 - "Solid backgrounds"
/// - Step 10 - "Hovered solid backgrounds"
/// - Step 11 - "Low-contrast text"
/// - Step 12 - "High-contrast text"
///
///
/// ## Steps 1–2: Backgrounds
///
/// Steps `1` and `2` are designed for app backgrounds and subtle component backgrounds. You
/// can use them interchangeably, depending on the vibe you're going for.
///
/// Appropriate applications include:
///
/// - Main app background
/// - Striped table background
/// - Code block background
/// - Card background
/// - Sidebar background
/// - Canvas area background
///
/// <Note>
///	    You may want to use white for your app background in light mode, and Step `1`
///	    or `2` from a gray or coloured scale in dark mode.
/// </Note>
///
///
/// ## Steps 3–5: Component backgrounds
///
/// Steps `3`, `4`, and `5` are designed for UI component backgrounds.
///
/// - Step `3` is for normal states.
/// - Step `4` is for hover states.
/// - Step `5` is for pressed or selected states.
///
/// If your component has a transparent background in its default state, you can use Step `3`
/// for its hover state.
///
/// <Note>
/// 	Steps `11` and `12`—which are designed for text—are guaranteed to Lc 60 and Lc
///	    90 APCA contrast ratio on top of a step `2` background from the same scale.
/// </Note>
///
///
/// ## Steps 6–8: Borders
///
/// Steps `6`, `7`, and `8` are designed for borders.
///
/// - Step `6` is designed for subtle borders on components which are not interactive. For
///   example sidebars, headers, cards, alerts, and separators.
/// - Step `7` is designed for subtle borders on interactive components.
/// - Step `8` is designed for stronger borders on interactive components and focus rings.
///
///
/// ## Steps 9–10: Solid backgrounds
///
/// Steps `9` and `10` are designed for solid backgrounds.
///
/// Step `9` has the highest chroma of all steps in the scale. In other words, it's the
/// purest step, the step mixed with the least amount of white or black. Because `9` is the
/// purest step, it has a wide range of applications:
///
/// - Website/App backgrounds
/// - Website section backgrounds
/// - Header backgrounds
/// - Component backgrounds
/// - Graphics/Logos
/// - Overlays
/// - Coloured shadows
/// - Accent borders
///
/// Step `10` is designed for component hover states, where step `9` is the component's
/// normal state background.
///
/// <Note>
///     Most step 9 colors are designed for white foreground text. `Sky`, `Mint`,
///	    `Lime`, `Yellow`, and `Amber` are designed for dark foreground text and steps
///	    `9` and `10`.
/// </Note>
///
///
/// ## Steps 11–12: Text
///
/// Steps `11` and `12` are designed for text.
///
/// - Step `11` is designed for low-contrast text.
/// - Step `12` is designed for high-contrast text.
///
/// ## Alpha Colors
///
/// Alpha color is a translucent color that achieves the same look against a
/// neutral background. Alpha colors are used for elements that need to retain
/// contrast when overlayed over different backgrounds.
///
/// Radix Colors alphas are designed against white background in light mode
/// and Gray 1 in dark mode.
public struct RadixColor: Sendable {
    public let s1: Color
    public let s2: Color
    public let s3: Color
    public let s4: Color
    public let s5: Color
    public let s6: Color
    public let s7: Color
    public let s8: Color
    public let s9: Color
    public let s10: Color
    public let s11: Color
    public let s12: Color

    init(
        namePrefix: String,
        bundle: Bundle = .main
    ) {
        self.s1 = Color("\(namePrefix)1", bundle: bundle)
        self.s2 = Color("\(namePrefix)2", bundle: bundle)
        self.s3 = Color("\(namePrefix)3", bundle: bundle)
        self.s4 = Color("\(namePrefix)4", bundle: bundle)
        self.s5 = Color("\(namePrefix)5", bundle: bundle)
        self.s6 = Color("\(namePrefix)6", bundle: bundle)
        self.s7 = Color("\(namePrefix)7", bundle: bundle)
        self.s8 = Color("\(namePrefix)8", bundle: bundle)
        self.s9 = Color("\(namePrefix)9", bundle: bundle)
        self.s10 = Color("\(namePrefix)10", bundle: bundle)
        self.s11 = Color("\(namePrefix)11", bundle: bundle)
        self.s12 = Color("\(namePrefix)12", bundle: bundle)
    }
}

extension RadixColor {
    // Add the color scales you want to use here. 
    public static let gray = RadixColor(namePrefix: "gray")
    public static let grayAlpha = RadixColor(namePrefix: "grayA")
}
