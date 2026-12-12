# Design foundations and visual rules

[Table of contents](../README.md) · [Component patterns](components.md) · [Interaction patterns](flows.md) · [Primary sources](sources.md)

Relict Metro UI follows the system light or dark theme and uses Cobalt (`#0050ef`) by default. To theme a group of components, set CSS custom properties on their container.

Place [the browser module `metro-ui.js`](../README.md#plain-html) next to your HTML file. Serve the page over HTTP. In this example, the switch inherits the dark theme and shows the accent color when it is on.

```html
<script type="module" src="./metro-ui.js"></script>
<style>
  .mail {
    --metro-color-scheme: dark;
    --metro-accent: #b61861;
    background: #000;
    padding: 1rem;
  }
</style>

<div class="mail">
  <metro-text-block variant="title2" level="2">Mail</metro-text-block>
  <metro-toggle-switch checked>Notifications</metro-toggle-switch>
</div>
```

To set the theme on one component, add `data-metro-theme="light"` or `data-metro-theme="dark"` to its tag. Check the text, focus indicator, and selected state against the background in both themes.

[Theme and CSS parts](../README.md#theme-and-css-parts) · [Typography and layout API](api.md#typography-and-layout) · [Appearance example](../examples/appearance/)

## Principles by generation

Use these checks when you review a screen. Start with a task the user can complete, then try it again with a different input device.

| Principle | What to check |
| --- | --- |
| Content first | Show what is open and what the user can do next. Give text and data the most space. Put secondary commands in a menu. |
| Spacing | Use headings to identify sections. Leave more space between groups than between items in a group. |
| Direct manipulation | Show feedback on contact. Once the control captures a drag, move the surface with the finger. |
| Motion | Show where a transition starts and ends. Keep the current state clear even if the user interrupts the transition. |
| Personalization | Keep the theme, accent, pinned destinations, and relevant updates consistent across screens. |
| Predictable return | Make the destination of Back clear before the user opens a detail view. Commit the navigation state when the operation completes. |

**Windows Phone 7.** The pre-release guide drew on signs in public spaces. Text size and position guide the eye. Space separates groups. A cropped edge suggests more content to the side. The five principles called for speed and clarity, a focus on content, consistency with the device, purposeful motion, and live updates that reflect the user’s choices. Apps used large headings, few permanent controls, the system Back button, and tiles that could update. [Windows Phone 7 UI Design and Interaction Guide 8–17](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=5)

The guide also set three goals for app tasks. **Personal** reflects the user's choices. **Relevant** takes account of people and places in the current context. **Connected** gives users access to their data and contacts. For example, a tile can open a saved destination, while an overview shows what matters now. [Windows Phone 7 Philosophy, pp. 8–9](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=5)

**Windows Phone 8.** The Dev Center described five stages. Define the main task in the concept. Organize content across screens. Specify transitions and feedback. Refine the grid, typography, and colors. Test them together in a prototype. In the Audible example, the Hub led to the library, store, and statistics. Users opened a section to complete a specific task. Test each component in a similar flow, including the return trip. [Process at Dev Center](https://web.archive.org/web/20130127123808id_/http://dev.windowsphone.com:80/en-us/design/process) · [App design process for Windows Phone](https://web.archive.org/web/20121105014709id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh202873(v=vs.105).aspx)

Microsoft's design brief template asks teams to identify the audience, purpose, and main benefit of the product. It also asks which design choices support that benefit and what tone to use. Use these questions to choose a realistic example for a component. [Design Brief Template](https://cmsresources.windowsphone.com/devcenter/en-us/downloads/Design_Brief_Template.docx)

**Windows Phone 8.1.** Microsoft traced the visual language to Swiss typography and transit signs. Motion helps users see where they are and how they got there. In a Hub, the background, shared header, and sections move together at different speeds. [Introduction to the Phone 8.1 Design Library](https://web.archive.org/web/20140410153319id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn642029.aspx) · [Original Phone Hub Guide](https://web.archive.org/web/20140408233046id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596112.aspx)

The Phone 8.1 guide recommends that you rank tasks and sketch both steady and temporary states. Use an app map to show the screen hierarchy. Use a task map to trace one sequence, such as a search that ends on a result card. Watch someone try the prototype without help. [App conceptualization](https://web.archive.org/web/20140618190015id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596096.aspx) · [Design the best app you can](https://web.archive.org/web/20140618112350id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596108.aspx)

**Windows Store and desktop apps.** The desktop guide **Defining vision** asks you to state the main benefit of the app in one sentence. Use it to choose tasks for the prototype and identify useful platform features. For example, people who plan a trip together might add seats, discuss a route, and send an invitation. Write down the steps for each task before you select controls. [Defining vision](https://web.archive.org/web/20140410154330id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh465427.aspx)

The Windows Phone 8 Dev Center and Windows Store 8.1 shared five principles. Pay attention to the grid, type, and accessibility. Respond quickly and smoothly to continuous touch. Use live data and typography to update the view. Keep only the controls the task needs on screen. Use platform contracts so apps can work together. [Principles at Dev Center](https://web.archive.org/web/20130111181057id_/http://dev.windowsphone.com:80/en-us/design/Principles) · [Windows 8.1 UX guidelines, pp. 7–10](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=7)

**Windows 10 and 11.** In early Windows 10 designs, the Photos team kept swipe navigation on phones because users often switched between the collection and albums. The Outlook team considered the depth of the account and folder hierarchy and feedback on commands in the bottom bar. Define destinations first. Then choose a control that fits the screen and input method. [Windows 10 Design](https://blogs.windows.com/windowsexperience/2015/04/29/windows-10-design-getting-the-balance-right/)

Modern Windows Design covers color, typography, navigation, commands, layout, geometry, layers, and motion. Windows 11 has its own materials and layering rules. Apply its guidance on themes, focus, and adaptive layouts while keeping the mobile Metro palette distinct. [Windows Design guidelines](https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview) · [Commanding basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics)

## Typography and text

**Library contract.** Choose a text role before you set the font. The roles are `Display`, `PageTitle`, `SectionTitle`, `ItemTitle`, `Body`, `Caption`, and `CommandLabel`. Specify the font family, size, line spacing, and weight for each role. Check that the font stack covers Cyrillic, digits, and all other scripts your app needs.

On `metro-text-block`, use `variant` for appearance and `level` for the heading level. For example, the Mail heading above uses `variant="title2"` and `level="2"`. Set `--metro-font` to change the font stack. By default, the library tries Segoe WP, Segoe UI, `system-ui`, then `sans-serif`.

Let a large heading extend past the edge only when it signals that the content continues. Keep the full section name available to assistive technology. At larger text sizes, let titles and commands wrap, give them more space, or provide access to the full text. Choose capitalization by role and language. Test the available width with real translations.

Windows Phone 7 used Segoe WP. The guide distinguished the app name, page title, section headings, body text, and secondary information. A page title stayed in place to give context. Wide layouts used distinct levels for the container title, section headings, and content. Modern Windows uses Segoe UI Variable. [Fonts, Page Title and Panorama](sources.md#2010-pdf-page-map) · [Typography in Windows](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography)

### Silverlight SDK text sizes and styles

Use the Silverlight sizes below to compare proportions. These values are in XAML units. The web components use relative sizes that scale with the root font size.

| SDK resource | Size (XAML units) |
| --- | ---: |
| `PhoneFontSizeSmall` | 18.667 |
| `PhoneFontSizeNormal` | 20 |
| `PhoneFontSizeMedium` | 22.667 |
| `PhoneFontSizeMediumLarge` | 25.333 |
| `PhoneFontSizeLarge` | 32 |
| `PhoneFontSizeExtraLarge` | 42.667 |
| `PhoneFontSizeExtraExtraLarge` | 72 |
| `PhoneFontSizeHuge` | 186.667 |

The base style uses Segoe WP at size 20 with `PhoneForegroundBrush`. The three title styles use Segoe WP Semilight. `PhoneTextTitle1Style` uses 72, `PhoneTextTitle2Style` uses 32, and `PhoneTextTitle3Style` uses 22.667. `PhoneTextGroupHeaderStyle` uses Semilight at 32 with a subtler brush. Adjust the proportions for display density and text scaling. The Phone 7 guide specifies distribution terms for Segoe WP. Use an installed copy or a compatible substitute. [SDK Resource Directory](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769552(v=vs.105)) · [Phone 7 guide, page 40](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=21)

The styles below inherit a horizontal margin of 12 from `PhoneTextBlockBase`. The SDK 8.0 dictionary sets the font and size. The text engine determines line spacing. [SDK 8.0 Dictionary](sources.md#extracted-windows-phone-sdk-80-resources)

| XAML style | Weight | Size (XAML units) | Brush |
| --- | --- | ---: | --- |
| `PhoneTextNormalStyle` | Regular | 20 | `PhoneForegroundBrush` |
| `PhoneTextSubtleStyle` | Regular | 20 | `PhoneSubtleBrush` |
| `PhoneTextSmallStyle` | Regular | 18.667 | `PhoneSubtleBrush` |
| `PhoneTextTitle1Style` | Semilight | 72 | `PhoneForegroundBrush` |
| `PhoneTextTitle2Style`, `PhoneTextLargeStyle` | Semilight | 32 | `PhoneForegroundBrush` |
| `PhoneTextTitle3Style` | Semilight | 22.667 | `PhoneForegroundBrush` |
| `PhoneTextExtraLargeStyle` | Semilight | 42.667 | `PhoneForegroundBrush` |
| `PhoneTextGroupHeaderStyle` | Semilight | 32 | `PhoneSubtleBrush` |
| `PhoneTextContrastStyle` | Semibold | 20 | `PhoneContrastForegroundBrush` |
| `PhoneTextAccentStyle` | Semibold | 20 | `PhoneAccentBrush` |
| `PhoneTextHugeStyle` | Light | 186.667 | `PhoneForegroundBrush` |

Each of the six Segoe WP faces in the original Phone 7 package has an OpenType weight. The weights are 200 (Light), 300 (Semilight), 400 (Regular), 600 (Semibold), 700 (Bold), and 800 (Black). All six cover the Russian alphabet, including U+0401 and U+0451. Each uses 2048 units per em. In the `hhea` metrics, ascent is 2210, descent is −514, and line gap is 0. The control template and layout algorithm determine the line height. [Composition, source and license of Font.zip](windows-phone-archive.md#windows-phone-7-package-contents)

### Interface tone

Use short verbs for commands. Give each command icon an accessible name that describes its purpose. If you shorten a visible label, keep the full accessible name. In an error message, say what happened and what the user can do next.

Microsoft's **Voice for Windows Phone** recommends natural language that fits the task and keeps its meaning in translation. Allow for inflected words, plural forms, and local date formats. [Voice for Windows Phone 8](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj662928(v=vs.105)) · [Voice in Phone 8.1 Documentation](https://web.archive.org/web/20140618162025id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596125.aspx)

## Layout, themes, and accent colors

**Library contract.** Keep color roles separate from spacing and typography. Use the accent as a color value. Assign a separate role to each state so its meaning stays clear when the accent changes.

| Token group | Minimum design roles and settings |
| --- | --- |
| Surfaces | `canvas`, `surface`, `overlay`, `scrim`, `divider` |
| Text and emphasis | `textPrimary`, `textSecondary`, `textDisabled`, `accent`, `onAccent`, `focus` |
| States | `selection`, `hover`, `pressed`, `error`, `warning`, `success`, `info` |
| Layout | Page margins, gaps within rows and between sections, minimum target size, panel height, and safe area insets |
| Motion | Durations for feedback, layer entry, and page transitions, easing curves, inertia, and reduced motion settings |

Use the [CSS custom properties](../README.md#theme-and-css-parts) to apply these roles. For example, `--metro-accent` sets the accent color. Use `--metro-on-accent` for content on that color and `--metro-accent-text` for accent text on the page.

- Check `onAccent` against the specific background. Test both light and dark themes.
- Show selection with a shape, marker, or label that works in monochrome. Keep focus visible on selected and pressed controls.
- Align long lists by row and detail views by content field.
- Reserve space for a fixed panel or make it an explicit overlay. Keep the last list item and focused fields visible when the keyboard opens.

[XAML theme resources](https://learn.microsoft.com/en-us/windows/uwp/design/controls-and-patterns/xaml-theme-resources) · [Color in Windows](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color) · [Layout overview](https://learn.microsoft.com/en-us/windows/apps/design/layout/)

**Windows Phone.** Phone 7 offered light and dark backgrounds and a user accent. Its guide covered theme changes and separate portrait and landscape layouts. Its physical pixel examples apply to devices of that generation. In WinUI, use the effective window size. A list/details view adapts to the available width. Keep the same item open when the orientation changes. [Units, orientation and themes in the Phone 7 Guide](sources.md#2010-pdf-page-map) · [Windows Adaptive Points](https://learn.microsoft.com/windows/apps/design/layout/screen-sizes-and-breakpoints-for-responsive-design) · [List/details](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details)

In Phone 8 Silverlight, a theme change updated the colors. A carrier or manufacturer could supply a custom accent. Accept any accent value the system supplies. [Theme design decisions for Windows Phone](https://web.archive.org/web/20121103210213/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh202878(v=vs.105).aspx)

In Phone Store apps, standard controls inherited the light or dark background and the user's accent from the system. The accent could also come from a carrier or manufacturer. [Theme design decisions for Windows Phone](https://web.archive.org/web/20140408233050id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596122.aspx)

The Windows Store apps 8.1 guide specified these minimum widths for its profiles. Check the main content, commands, overlays, and navigation at the minimum width. [Guidelines for supporting multiple screen sizes](https://web.archive.org/web/20140714071743/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465349.aspx)

| Historical profile | Minimum width |
| --- | ---: |
| Phone, portrait | 384 effective px |
| Phone, landscape | 640 effective px |
| Desktop, default | 500 px |
| Desktop, with explicit support for narrow windows | 320 px |

**WinUI.** `{ThemeResource}` resolves a key when XAML loads and again when the theme changes. It also updates resources in an active visual state, such as a focus brush when the user turns on a contrast theme. The `Light`, `Dark`, and `HighContrast` dictionaries supply values for the same roles. Contrast themes use the user's system colors for brushes such as button background and text. [ThemeResource Extension](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/themeresource-markup-extension) · [Contrast themes](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/high-contrast-themes)

`AdaptiveTrigger` activates a visual state when the window reaches a minimum width or height in effective pixels. If you specify both, the window must meet both conditions. Choose breakpoints that fit the content. Lay out nested components within the space they receive. Preserve selected keys and navigation history across layout changes. If a change hides the focused element, move focus to its nearest visible equivalent. [Responsive layouts](https://learn.microsoft.com/en-us/windows/apps/develop/ui/layouts-with-xaml) · [AdaptiveTrigger](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.adaptivetrigger)

### Phone 8 Silverlight geometry and theme resources

The Phone 8 SDK defines these values in XAML units. In a pair, the first value applies horizontally and the second applies vertically. Use these template measurements together with the physical [touch target guidelines](#input-and-feedback).

| SDK resource | Value | Applies to |
| --- | ---: | --- |
| `PhoneMargin` | 12 | All sides |
| `PhoneHorizontalMargin` | `12, 0` | Left and right |
| `PhoneVerticalMargin` | `0, 12` | Top and bottom |
| `PhoneBorderThickness`, `PhoneStrokeThickness` | 3 | Borders and strokes |
| `PhoneTouchTargetOverhang` | 12 | All sides of a touch target |
| `PhoneTouchTargetLargeOverhang` | `12, 20` | 12 on each side, 20 at the top and bottom |

Use `PhoneForegroundBrush` and `PhoneBackgroundBrush` for the main foreground and background. `PhoneDisabledBrush` and `PhoneSubtleBrush` cover disabled and secondary content. `PhoneChromeBrush` matches the Application Bar. TextBox uses separate brushes for the caret, selection, and editing state. The Silverlight example reads the theme from `PhoneDarkThemeVisibility` and the accent from `PhoneAccentColor`. [Theme resources for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769552(v=vs.105)) · [How to apply theme resources for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769545(v=vs.105))

| Screen in Phone 8 Update 3 | Physical pixels | Area after scaling | `ScaleFactor` |
| --- | --- | --- | --- |
| WVGA | 480 × 800 | 480 × 800 | 100 |
| WXGA | 768 × 1280 | 480 × 800 | 160 |
| 720p | 720 × 1280 | 480 × 853 | 150 |
| 1080p | 1080 × 1920 | 480 × 853 | 150 |

On a 1080p screen, the app reads a `ScaleFactor` of 150, but the system scales by 2.25. Microsoft's `Grid` example uses `Auto` and `*` for row heights. On a 16:9 screen, the app gains 53 units of height at the same width. Test both aspect ratios. Check the graphics at each size that has a separate asset. [Multi-resolution apps for Windows Phone 8](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj206974(v=vs.105))

### Light and Dark color roles in SDK 8.0

These values come from the SDK 8.0 design dictionaries `Dark\ThemeResources.xaml` and `Light\ThemeResources.xaml`. Colors use `#AARRGGBB`. For example, `#DE000000` in the light theme means black with an alpha value of `DE`. The background affects the final color of a translucent brush. [Checking the package and the path to files](sources.md#extracted-windows-phone-sdk-80-resources)

| Color key | Dark | Light | Use |
| --- | --- | --- | --- |
| `PhoneBackgroundColor` | `#FF000000` | `#FFFFFFFF` | Background |
| `PhoneForegroundColor` | `#FFFFFFFF` | `#DE000000` | Primary text and borders |
| `PhoneContrastBackgroundColor` | `#FFFFFFFF` | `#DE000000` | Contrast background |
| `PhoneContrastForegroundColor` | `#FF000000` | `#FFFFFFFF` | Text on a contrast background |
| `PhoneDisabledColor` | `#66FFFFFF` | `#4D000000` | Disabled text and borders |
| `PhoneSubtleColor` | `#99FFFFFF` | `#66000000` | Secondary text and lines |
| `PhoneTextHighContrastColor` | `#FFFFFFFF` | `#DE000000` | High-contrast text |
| `PhoneTextMidContrastColor` | `#99FFFFFF` | `#73000000` | Medium-contrast text |
| `PhoneTextLowContrastColor` | `#73FFFFFF` | `#40000000` | Low-contrast text |
| `PhoneChromeColor` | `#FF1F1F1F` | `#FFDDDDDD` | System panels |
| `PhoneSemitransparentColor` | `#AA000000` | `#AAFFFFFF` | Translucent background |
| `PhoneProgressBarBackgroundColor` | `#19FFFFFF` | `#19000000` | Progress bar background |
| `PhoneButtonBasePressedForegroundColor` | `#FFFFFFFF` | `#FFFFFFFF` | Pressed button text |
| `PhoneTextBoxColor` | `#BFFFFFFF` | `#26000000` | Text box background at rest |
| `PhoneTextBoxForegroundColor` | `#FF000000` | `#DE000000` | Text box text |
| `PhoneTextCaretColor` | `#FF000000` | `#DE000000` | Text caret |
| `PhoneTextBoxEditBackgroundColor` | `#FFFFFFFF` | `#00000000` | Text box background during editing |
| `PhoneTextBoxReadOnlyColor` | `#77000000` | `#2E000000` | Read-only text box |
| `PhoneTextBoxSelectionForegroundColor` | `#FFFFFFFF` | `#FFFFFFFF` | Selected text |
| `PhoneInactiveColor` | `#33FFFFFF` | `#33000000` | Inactive color (obsolete) |
| `PhoneInverseInactiveColor` | `#FFCCCCCC` | `#FFE5E5E5` | Inverse inactive color (obsolete) |
| `PhoneInverseBackgroundColor` | `#FFFFFFFF` | `#FFDDDDDD` | Inverse background (obsolete) |
| `PhoneBorderColor` | `#BFFFFFFF` | `#99000000` | Border color (obsolete) |

In both themes, `PhoneTextBoxEditBorderBrush` sets the border during editing. `PhoneRadioCheckBoxPressedBrush` sets the fill when the user presses a CheckBox or RadioButton. Both brushes use the current `PhoneAccentColor`.

At rest, CheckBox and RadioButton have transparent fills. Their borders and marks use `PhoneForegroundColor`. The control template sets the disabled brushes. An inactive Pivot header has an opacity of 0.4 in Dark and 0.23144 in Light. [Official names and assignment of resources](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769552(v=vs.105))

### Color roles in SDK 7.0 and 7.1

In both SDK versions, Dark and Light each have ten accent options. Within each theme, only `PhoneAccentColor` changes between options. All literal colors shared with the SDK 8.0 table have the same values. SDK 7.0 and 7.1 also define separate colors for the TextBox edit border, CheckBox, and RadioButton. [Extracted dictionaries](sources.md#extracted-windows-phone-sdk-80-resources)

| SDK 7.0 and 7.1 color key | Dark | Light |
| --- | --- | --- |
| `PhoneTextBoxEditBorderColor` | `#FFFFFFFF` | `#DE000000` |
| `PhoneRadioCheckBoxColor` | `#BFFFFFFF` | `#26000000` |
| `PhoneRadioCheckBoxDisabledColor` | `#66FFFFFF` | `#00000000` |
| `PhoneRadioCheckBoxCheckColor` | `#FF000000` | `#DE000000` |
| `PhoneRadioCheckBoxCheckDisabledColor` | `#66000000` | `#4D000000` |
| `PhoneRadioCheckBoxPressedColor` | `#FFFFFFFF` | `#00000000` |
| `PhoneRadioCheckBoxPressedBorderColor` | `#FFFFFFFF` | `#DE000000` |

### Phone 7.5 and 8 accent palette

The 2014 MSDN illustration lists 20 Phone 8 accents. Ten also appear in the Phone 7.5 column. The table uses the hexadecimal ARGB values from that illustration. Parentheses show the Phone 7.5 name where it differs. The `accent` design token accepts the color the device supplies. [Themes for Windows Phone, 2014 Edition](https://web.archive.org/web/20140419214046id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/develop/ff402557(v=vs.105).aspx) · [Original MSDN Table](https://web.archive.org/web/20130925151014id_/http://i.msdn.microsoft.com/dynimg/IC674329.png)

| Phone 8 accent | Phone 8 ARGB | Phone 7.5 ARGB |
| --- | --- | --- |
| Lime | `#FFA4C400` | `#FFA2C139` |
| Green | `#FF60A917` | `#FF339933` |
| Emerald | `#FF008A00` | — |
| Teal (Viridian) | `#FF00ABA9` | `#FF00ABA9` |
| Cyan (Blue) | `#FF1BA1E2` | `#FF1BA1E2` |
| Cobalt | `#FF0050EF` | — |
| Indigo | `#FF6A00FF` | — |
| Violet (Purple) | `#FFAA00FF` | `#FFAA00FF` |
| Pink | `#FFF472D0` | `#FFE671B8` |
| Magenta | `#FFD80073` | `#FFD80073` |
| Crimson | `#FFA20025` | — |
| Red | `#FFE51400` | `#FFE51400` |
| Orange (Mango) | `#FFFA6800` | `#FFF09609` |
| Amber | `#FFF0A30A` | — |
| Yellow | `#FFE3C800` | — |
| Brown | `#FF825A2C` | `#FFA05000` |
| Olive | `#FF6D8764` | — |
| Steel | `#FF647687` | — |
| Mauve | `#FF76608A` | — |
| Sienna | `#FFA0522D` | — |

**Record the palette version when you compare designs.** The MSDN illustrations and SDK dictionaries differ in several places.

- The 2012 illustration lists Yellow as `#FFD8C100` and Sienna as `#FF7A3B3F`. In 2014, the hex value for Yellow changed to `#FFE3C800`, but the chart still shows RGB `216, 193, 0`.
- Both illustrations list Pink as RGB `244, 141, 208`. The hex value and color swatch correspond to `244, 114, 208`.
- A separate Silverlight example uses Purple `#FFA200FF`.

[Table from the 2012 edition](https://web.archive.org/web/20140518062640/http://i.msdn.microsoft.com/dynimg/IC619215.png) · [Table from the 2014 edition](https://web.archive.org/web/20130925151014id_/http://i.msdn.microsoft.com/dynimg/IC674329.png) · [Reading the accent in Silverlight](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769545(v=vs.105))

Of the 20 files in the SDK 8.0 `Design\AccentColors` folder, 19 match the Phone 8 column in both name and value. The design package includes **Taupe `#FF87794E`** where the MSDN table lists **Sienna `#FFA0522D`**. [SDK 8.0 color dictionaries](sources.md#extracted-windows-phone-sdk-80-resources)

To reproduce a specific release, use its design dictionaries. SDK 7.0 uses `#FF8CBF26` for Lime and `#FFFF0097` for Magenta. SDK 7.1 uses `#FFA2C139` for Lime and `#FFD80073` for Magenta. Both versions use **Purple `#FFA200FF`**. The other seven accents match the MSDN column for Phone 7.5. [SDK packages](sources.md#extracted-windows-phone-sdk-80-resources)

### XAML themes and typography in Phone 8.1 Store apps

The archived phone copy of `generic.xaml` contains four dictionaries. `Default` is the dark theme. The others are `Light`, `HighContrastBlack`, and `HighContrastWhite`. All four get the accent from `SystemColorControlAccentColor`. The copy has no assembly number. The table lists every literal `Color` value in these dictionaries. [Copy of generic.xaml](https://gist.github.com/tmyt/dca3b0ccb3374c90a11a1b2e5b04ff2c/784d54c4b867dff1ac67cbd99a5f18b0aa997385#file-generic-xaml-L16-L74) · [Microsoft's Guide to Themes](https://web.archive.org/web/20140408233050id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596122.aspx)

| Color key | Default | Light | HighContrastBlack | HighContrastWhite |
| --- | --- | --- | --- | --- |
| `PhoneBaseBlackColor` | `#FF000000` | `#FF000000` | `#FF000000` | `#FF000000` |
| `PhoneBaseWhiteColor` | `#FFFFFFFF` | `#FFFFFFFF` | `#FFFFFFFF` | `#FFFFFFFF` |
| `PhoneBackgroundColor` | `#FF000000` | `#FFFFFFFF` | `#FF000000` | `#FFFFFFFF` |
| `PhoneDisabledColor` | `#66FFFFFF` | `#66000000` | `#66FFFFFF` | `#66000000` |
| `PhoneForegroundColor` | `#FFFFFFFF` | `#FF000000` | `#FFFFFFFF` | `#FF000000` |
| `PhonePageBackgroundColor` | `#FF000000` | `#FFFFFFFF` | `#FF000000` | `#FFFFFFFF` |
| `PhoneTextHighColor` | `#FFFFFFFF` | `#DE000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneTextMidColor` | `#99FFFFFF` | `#73000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneTextLowColor` | `#73FFFFFF` | `#40000000` | `#73FFFFFF` | `#40000000` |
| `PhoneTextOverAccentColor` | `#FFFFFFFF` | `#FFFFFFFF` | `#FF000000` | `#FFFFFFFF` |
| `PhoneBaseHighColor` | `#FFFFFFFF` | `#FF000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneBaseMediumHighColor` | `#CCFFFFFF` | `#BF000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneBaseMidColor` | `#99FFFFFF` | `#73000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneBaseMediumMidColor` | `#80FFFFFF` | `#80000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneBaseMediumMidSolidColor` | `#FF666666` | `#FFCCCCCC` | `#FF666666` | `#FFCCCCCC` |
| `PhoneBaseLowColor` | `#73FFFFFF` | `#40000000` | `#73FFFFFF` | `#40000000` |
| `PhoneBaseLowSolidColor` | `#FF747474` | `#FFBFBFBF` | `#FF747474` | `#FFBFBFBF` |
| `PhoneImagePlaceholderColor` | `#FF3D3D3D` | `#FFCCCCCC` | `#FFFFFFFF` | `#FF000000` |
| `PhoneChromeColor` | `#FF1F1F1F` | `#FFDDDDDD` | `#FF1F1F1F` | `#FFDDDDDD` |
| `PhoneControlBackgroundColor` | `Transparent` | `Transparent` | `#FFFFFFFF` | `#FF000000` |
| `PhoneControlDisabledColor` | `#66FFFFFF` | `#66000000` | `#FFFFFFFF` | `#FF000000` |
| `PhoneControlForegroundColor` | `#FFFFFFFF` | `#FF000000` | `#FF000000` | `#FFFFFFFF` |
| `TextBoxBackgroundColor` | `#FFFFFFFF` | `#FFBFBFBF` | `#FF000000` | `#FFFFFFFF` |
| `TextBoxBorderColor` | `#FFFFFFFF` | `#FFBFBFBF` | `#FFFFFFFF` | `#FF000000` |
| `TextBoxForegroundColor` | `#FF000000` | `#FF000000` | `#FFFFFFFF` | `#FF000000` |
| `TextBoxPlaceholderColor` | `#FF909090` | `#40000000` | `#73FFFFFF` | `#FF909090` |
| `ContentDialogDimmingColor` | `#99000000` | `#99FFFFFF` | `#99000000` | `#99FFFFFF` |

`ApplicationPageBackgroundThemeBrush` uses `PhoneBackgroundColor`. `ApplicationForegroundThemeBrush` uses `PhoneBaseMediumHighColor`. The app title uses `PhoneForegroundColor` and secondary text uses `PhoneBaseMidColor`. `ContentDialog` uses `PhoneChromeColor` for the dialog background and `ContentDialogDimmingColor` to dim the page behind it. [Brush aliases in the XAML dictionary](https://gist.github.com/tmyt/dca3b0ccb3374c90a11a1b2e5b04ff2c/784d54c4b867dff1ac67cbd99a5f18b0aa997385#file-generic-xaml-L73-L105)

The dictionary defines six `TextStyle…FontSize` values. `ContentControlThemeFontFamily` specifies Segoe WP and `ContentControlFontSize` is 20.26 XAML units. Individual controls can override these defaults. [Text sizes in the XAML dictionary](https://gist.github.com/tmyt/dca3b0ccb3374c90a11a1b2e5b04ff2c/784d54c4b867dff1ac67cbd99a5f18b0aa997385#file-generic-xaml-L1437-L1450) · [XAML and WinJS specifications](store-81-visual-specs.md)

| Text style | Size (XAML units) |
| --- | ---: |
| Small | 10.66 |
| Medium | 16 |
| Large | 18.14 |
| ExtraLarge | 25.5 |
| ExtraLargePlus | 29.86 |
| ExtraExtraLarge | 34.14 |

### Phone 8 export asset sizes

The icon catalog lists the SDK icon sets, resource names, and App Bar icon geometry. [Windows Phone Metro Icons](metro-icons.md)

Keep the exported image, visible symbol, and touch target sizes separate. The Asset Template Guide lists physical pixel sizes for WVGA, 720p, and WXGA. For example, 26 × 26 px describes the symbol inside the WVGA App Bar button. Use the input guidelines for the profile to size the touch target. [Asset Template Guide, pp. 1-8](https://github.com/ghuntley/ux-design-for-windows-phone/blob/9f951a29e44013b8cb8208d6e063b94656af7723/ms%20windows%20phone%20templates/AssetTemplateGuide.pdf)

| Resource | Phone 8 template sizes (physical pixels) |
| --- | --- |
| App Bar button, WVGA | 48 × 48 circle with a 26 × 26 symbol |
| Splash screen | 768 × 1280 shared image. Separate images use 480 × 800 for WVGA, 720 × 1280 for 720p, and 768 × 1280 for WXGA. |
| Panorama background | 1536 × 1280 |
| Application icon | 99 × 99 with a 14 px inset |
| Flip and Cycle tiles | Small, 159 × 159 with a 43 px margin. Medium, 336 × 336 with a 101 px margin. Wide, 691 × 336 with 279 × 101 px margins. Fill the entire tile with the background. |
| Iconic tiles | Small icons fit within 110 × 110. Medium icons fit within 202 × 202. The template margins are 19 and 34 px, respectively. The guide recommends cropping the export to the top and bottom edges of the symbol. |
| Lock screen | 768 × 1280 background and 38 × 38 icon |
| Lens badge | 173 × 173 for WVGA, 259 × 259 for 720p, and 277 × 277 for WXGA |
| File association and Store badges | File association icons are squares with sides of 33, 69, and 179 px. Store images are 300 × 300 and 1000 × 800. |

### Phone 8.1 Store app assets

The Phone 8.1 graphics guide recommends using text and content to highlight tasks. Use graphics to identify an action, state, or brand. For tiles with a system background, use a white symbol on a transparent image. The splash screen appears only briefly. Repeat any text the user needs on the next screen. [Essential graphics, visual indicators, and notifications](https://web.archive.org/web/20141012014027id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596109.aspx)

The original Phone 8.1 ZIP contains templates at 100%, 140%, and 240% scale. At 100%, Windows Runtime lists Start tiles of 71 × 71, 150 × 150, and 310 × 150 px. The app list icon is 44 × 44 px. Group all sizes for the same asset together. The system selects the file and notification template for the tile size. [Phone Store apps templates](https://cmsresources.windowsphone.com/devcenter/en-us/downloads/Visual_Assets_Templates_for_Windows_Phone_Store_apps.zip) · [Tile and toast visual assets](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh781198(v=win.10))

The six-page guide pairs App Bar masks of 32, 45, and 77 px with symbols of 18, 25, and 41 px, respectively. The package includes Hub backgrounds for different themes and scales. Use a low-contrast background to keep headings and content legible. [Visual Asset Design Templates for Windows Phone Store apps](windows-phone-archive.md#visual-asset-templates-for-windows-phone-store-apps)

The table gives canvas sizes in physical pixels. Parentheses show the side length of the square symbol where available. The guide requires the 240% files and recommends all scales. File associations require `targetsize` values of 63, 129, and 336 px. [Original templates and guide](https://cmsresources.windowsphone.com/devcenter/en-us/downloads/Visual_Assets_Templates_for_Windows_Phone_Store_apps.zip)

| Asset | 100% | 140% | 240% |
| --- | --- | --- | --- |
| `Square71x71Logo` · Small tile | 71 × 71 (32) | 99 × 99 (45) | 170 × 170 (77) |
| `Square150x150Logo` · Medium tile | 150 × 150 (60) | 210 × 210 (84) | 360 × 360 (144) |
| `Wide310x150Logo` · Wide tile | 310 × 150 (60) | 434 × 210 (84) | 744 × 360 (144) |
| `Square44x44Logo` · App list icon | 44 × 44 (32) | 62 × 62 (44) | 106 × 106 (76) |
| `StoreLogo` | 50 × 50 (32) | 70 × 70 (46) | 120 × 120 (80) |
| Hub background | 640 × 533 | 1097 × 914 | 1536 × 1280 |
| `SplashScreen@Image` | 480 × 800 | 672 × 1120 | 1152 × 1920 |
| `AppBarButton` mask | 32 × 32 (18) | 45 × 45 (25) | 77 × 77 (41) |

## Input and feedback

Keep the current task, selection, and entered data intact when the user changes input devices. Size controls for touch. Support precise pointing with a mouse or touchpad, pointing and drawing with a pen, and navigation and commands with a keyboard. [Input and feedback patterns](https://web.archive.org/web/20140501004253id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn456349.aspx)

| Input | What to check |
| --- | --- |
| Touch | Show feedback on contact. Activate on release. Cancel the pending tap if a drag takes over or the gesture is canceled. A hold can open a context menu. |
| Mouse | Show a hint on hover. Use the primary button to activate and the secondary button to open the context menu. Let the wheel scroll the collection. |
| Keyboard | Use Tab to move between controls and arrow keys within a composite control. Support Enter or Space as the control's role requires. Use Escape to dismiss a layer that allows cancellation. |
| Screen reader | Expose the name, role, value, and state. Make actions such as opening, selecting, editing, and showing a menu available to assistive technology. Announce section changes. |
| Pen | Support pointing and activation. Define separate gestures for handwriting and ink surfaces. |

**Windows Phone 7.** The guide covers tap, double tap, pan, flick, hold, and pinch/stretch. Feedback starts on contact and a tap takes effect on release. The usual minimum touch target was 9 mm with a 2 mm gap. The guide allowed 7 mm as an exception. It treated on-screen and hardware keyboards as separate input surfaces. Modern Windows distinguishes touch, mouse, keyboard, and pen input. [Phone 7 guide, pp. 70–102](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=36) · [Touch interactions](https://learn.microsoft.com/en-us/windows/apps/design/input/touch-interactions) · [Keyboard interactions](https://learn.microsoft.com/en-us/windows/apps/develop/input/keyboard-interactions)

**Phone Store apps.** A tap stops inertial scrolling. During a pan, the surface follows the finger. On release, it settles at a valid position. A flick keeps the surface moving after release. A pinch changes the zoom around the midpoint between the fingers. Coordinate gesture handling with the scroll position and zoom level. [Phone 8.1 gestures in MSDN](https://web.archive.org/web/20140501211142id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596119.aspx)

The Phone 8.1 guide distinguishes the visible symbol, touch target, and gap between targets. It recommends at least 9 × 9 mm for primary actions. When height is limited, a wide row can use a target 15 mm wide and 7 mm high. Allow more space for actions with costly consequences if triggered by accident. These physical dimensions apply to the historical profile. [Interactions and usability in MSDN](https://web.archive.org/web/20140408235718id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596113.aspx)

## Motion and continuity

**Library contract.** Follow the user's finger during a drag. On release, move the surface to its target state. For a command, use the selected item, heading, or direction of navigation to connect the two screens. If a shared element disappears or changes shape, use a short page transition.

With reduced motion, switch immediately or use a slight fade. Use the same model for the route, selection, and focus in either motion setting.

| Event | Behavior |
| --- | --- |
| Drag starts | Once the container captures the drag, cancel any pending activation of a nested button. |
| Release | Use the control's axis and velocity rules to settle on the adjacent section or return to the current one. |
| New input during a transition | Interrupt the animation. Start from the visible position. Commit the result of the sequence once. |
| Width or theme changes | Recalculate the layout. Preserve the current state. If the old geometry no longer works, finish at the destination. |
| Return from details | If the source item still exists, restore it and its position before you restore focus. |

The original Phone Hub moves its background, header, and content at different speeds. Pivot switches between adjacent views. WinUI distinguishes page transitions from animations that connect a list item to its detail view. [Windows 8.1 UX guidelines, pages 131–135 and 161–164](sources.md#windows-81-and-windows-phone-81) · [Page transitions](https://learn.microsoft.com/en-us/windows/apps/design/motion/page-transitions) · [Connected animation](https://learn.microsoft.com/en-us/windows/apps/develop/motion/connected-animation)

### Motion in Phone 8 and 8.1

Microsoft's guide distinguishes page transitions from local feedback. Turnstile shows the direction of navigation. Tilt confirms a touch on an interactive surface. The Panorama entrance can suggest a scroll direction. The guide describes smooth deceleration on entry, acceleration on exit, and an optional S-curve for long movements. Treat exact curves and durations as theme design choices. For example, Pivot uses `--metro-motion` for its transition duration. [Animations, motion, and output for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202871(v=vs.105))

For Phone Store apps, MSDN links Tilt to `PointerDownThemeAnimation` and calls for feedback during the gesture. Use a local animation to show a control state change. Use a directional transition to show movement through navigation history. Show progress for long tasks. Respect system settings when you add sound or vibration. [Animations, Motion, and Output for Phone Store Apps](https://web.archive.org/web/20141223184936id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596095.aspx)

### WinUI transition semantics

| Change | WinUI transition | How to apply it |
| --- | --- | --- |
| Switch main sections | `EntranceNavigationTransitionInfo` moves content into view and fades it in. | Apply the focus rules of the new root page. |
| Open a child page | `DrillInNavigationTransitionInfo` shows movement deeper into the hierarchy. | Connect the transition to the detail route. Reverse it on return. |
| Go to an adjacent page | `SlideNavigationTransitionInfo` sets the direction of horizontal entry. | Use the section order and gesture direction. Account for right-to-left layouts. |
| Show the same item in a new view | Connected Animation links the two views. `SuppressNavigationTransitionInfo` skips the standard Frame transition. | Match the views by item key. Use a normal page transition if virtualization removes the row or the item disappears. |

[Page transitions](https://learn.microsoft.com/en-us/windows/apps/develop/motion/page-transitions) · [Connected animation](https://learn.microsoft.com/en-us/windows/apps/develop/motion/connected-animation)

## Accessibility and localization

- Size the touch target independently of the visible icon. Keep controls legible when the user increases the text size. Let the system keyboard handle input when needed.
- In right-to-left (RTL) layouts, adjust the logical start edge, item order, and transition direction. Mirror an icon only when its meaning requires it.
- Keep the reading order consistent with the task on both narrow and wide screens. Include static text in the reading order. Use Tab for interactive elements.
- Announce changes according to their importance. Announce a new phase of a task. Avoid announcing every background tile update.

[Windows accessibility](https://learn.microsoft.com/en-us/windows/apps/design/usability/) · [Guidelines for interactions, pp. 390-393](sources.md#2014-pdf-page-map) · [Globalization and Localization in the Phone 7 Guide](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=12)

Windows 8.1 recommended updating only the affected part of a page and reporting the result through a live region. Keep the identity and reading order of unchanged elements. Announce routine changes when the screen reader is free. Reserve urgent announcements for results that need immediate attention. [Microsoft’s Accessibility Guide, pp. 390–392](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=390) · [AutomationProperties.LiveSetting](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.automation.automationproperties.livesetting?view=windows-app-sdk-2.0)

**Test the layout.** Try a long Russian heading, an RTL language, and a scroll area on the right. Open the on-screen keyboard on a narrow screen. Enlarge the text. Check high contrast and reduced motion. Complete a primary action without a gesture. For a collection that loads data on demand, test a missing item. Load the item. Reorder the collection and check that the view restores its position.
