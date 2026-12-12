# Specifications for Windows Phone Silverlight Controls

Compare the default control styles in `Design/System.Windows.xaml` for Windows Phone 7.0, 7.1, and 8.0. The tables use SDK visual state names, logical XAML units, and `#AARRGGBB` colors. Four inset values specify the left, top, right, and bottom edges, in that order.

[Component patterns](components.md) · [Design foundations](foundations.md) · [Interaction patterns](flows.md) · [Toolkit controls](toolkit-visual-specs.md) · [Phone 8.1 Store controls](store-81-visual-specs.md)

## Basic dimensions and brushes

All three profiles set `PhoneBorderThickness` and `PhoneStrokeThickness` to 3. `PhoneHorizontalMargin` is `12,0` and `PhoneVerticalMargin` is `0,12`.

The touch target can extend beyond the visible shape. `PhoneTouchTargetOverhang` adds 12 on all sides. `PhoneTouchTargetLargeOverhang` adds 12 on the left and right and 20 above and below. With the larger overhang, a 32 × 32 square occupies 56 × 72 units before extra content or layout constraints. [Geometry and theme resources](foundations.md#phone-8-silverlight-geometry-and-theme-resources)

| SDK 8.0 role and brush | Dark | Light |
| --- | --- | --- |
| Foreground and default border, `PhoneForegroundBrush` | `#FFFFFFFF` | `#DE000000` |
| Application background, `PhoneBackgroundBrush` | `#FF000000` | `#FFFFFFFF` |
| Disabled foreground, `PhoneDisabledBrush` | `#66FFFFFF` | `#4D000000` |
| Pressed button text, `PhoneButtonBasePressedForegroundBrush` | `#FFFFFFFF` | `#FFFFFFFF` |
| System bar background and unfilled Slider track, `PhoneChromeBrush` | `#FF1F1F1F` | `#FFDDDDDD` |
| Unfilled ProgressBar track, `PhoneProgressBarBackgroundBrush` | `#19FFFFFF` | `#19000000` |
| Default field fill and border, `PhoneTextBoxBrush` | `#BFFFFFFF` | `#26000000` |
| Field text and caret, system brush | `#FF000000` | `#DE000000` |
| Focused field fill, `PhoneTextBoxEditBackgroundBrush` | `#FFFFFFFF` | `#00000000` |
| Read-only field text, `PhoneTextBoxReadOnlyBrush` | `#77000000` | `#2E000000` |
| Selected text in `TextBox`, `PhoneTextBoxSelectionForegroundBrush` | `#FFFFFFFF` | `#FFFFFFFF` |
| Selected text in `PasswordBox`, `PhoneContrastBackgroundBrush` | `#FFFFFFFF` | `#DE000000` |

`PhoneAccentBrush` refers to `PhoneAccentColor`. The focused field border, text selection background, and fill of several active controls use the user's accent. [SDK 8.0 theme colors](foundations.md#light-and-dark-color-roles-in-sdk-80) · [Accent palette](foundations.md#phone-75-and-8-accent-palette)

## Buttons and choices

| Control | SDK 8.0 geometry and typography | SDK 8.0 visual states |
| --- | --- | --- |
| `ButtonBase`, `Button`, `RepeatButton` | Border thickness 3, corner radius 0. Padding `10,5,10,6`. Transparent overhang 12. Segoe WP Semibold 22.667. | **Normal** uses a transparent fill and the foreground color for the border and text. **Pressed** uses the accent fill, white text, and the normal border. **Disabled** uses a transparent fill and `PhoneDisabledBrush` for the text and border. **MouseOver** is empty. |
| `ToggleButton` | Shared button style with padding 8 and outer spacing 12. Segoe WP Semibold 22.667. | **Unchecked** looks like a normal button. **Checked** uses the accent fill and white text. **Disabled** uses a separate layer with a muted border and text. If also checked, the button has a muted fill and border with text in the page background color. |
| `CheckBox` | Square 32 × 32, border thickness 3. Check mark 23 × 21, inner square 16 × 16. Label inset 12. Transparent overhang 12 on each side and 20 above and below. Segoe WP 22.667. | **Normal** uses a transparent fill and the foreground color for the border and mark. **Pressed** uses the accent fill and a white mark. **Disabled** mutes the border, mark, and label. A separate state group controls the mark. **Checked** shows a check mark, **Unchecked** an empty box, and **Indeterminate** an inner square. |
| `RadioButton` | Outer circle 32 × 32, stroke thickness 3. Inner circle 16 × 16. Label inset 12. Transparent overhang 12 on each side and 20 above and below. Segoe WP 22.667. | **Normal**, **Pressed**, and **Disabled** use the same color roles as CheckBox. **Checked** shows the inner circle. **Unchecked** hides it. **Indeterminate** is empty. Selecting a button changes the group's single selected key. |
| `HyperlinkButton` | Underlined label at size 22.667. Transparent background, side margins of 12, and padding of 0. | The label uses the foreground color. **Pressed** changes the color to the accent. **Disabled** uses `PhoneDisabledBrush`. **MouseOver** is empty. |

In 7.0 and 7.1, `ButtonBase` used a label size of 25.333 and padding of `10,3,10,5`. A pressed button used the foreground color for its fill and border and the page background color for its label. A checked `ToggleButton` used the same inversion. Pressing `HyperlinkButton` set the label opacity to 0.5. [Button guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh487169(v=vs.105)) · [HyperlinkButton guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202899(v=vs.105))

CheckBox and RadioButton kept the same outer dimensions across profiles. In 7.0 and 7.1, the CheckBox check mark measured 24 × 18. Both controls used these theme colors in those profiles.

- **Dark** used a translucent white fill (`#BFFFFFFF`) and a black mark. Pressing the control turned the fill white. A disabled control used `#66FFFFFF` for the fill and `#66000000` for the mark.
- **Light** used a translucent black fill (`#26000000`) and a `#DE000000` mark. Pressing the control made the fill transparent and set the border to the foreground color. A disabled control used a transparent fill and a `#4D000000` mark.

In 8.0, both controls use a transparent fill and a contrasting border at rest. Pressing either control applies the accent fill. [CheckBox guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202897(v=vs.105)) · [RadioButton guide](https://web.archive.org/web/20121105043452/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh202881(v=vs.105).aspx)

Tapping the label has the same effect as tapping the box or circle. Microsoft's screen templates allow up to two lines for each label. The historical button and choice templates have no separate focus state. For keyboard navigation, the library adds a visible focus indicator over the selected profile's geometry. [Phone 8 PSD and PDF templates](windows-phone-archive.md#windows-phone-8-package-contents) · [Input and feedback](foundations.md#input-and-feedback) · [Group selection](flows.md#39-group-checkbox-and-visual-states)

## Input fields

| Control | Geometry and typography | Visual states |
| --- | --- | --- |
| `TextBox` | Segoe WP 25.333, border thickness 3, transparent overhang 12, `Padding` 2. Additional content inset `1,2`. | **Normal** and **Unfocused** use `PhoneTextBoxBrush` for the background and border. **Focused** uses the editing background and an accent border. **Disabled** uses a transparent fill with a muted border and text. **ReadOnly** uses the normal fill and a separate muted text brush. **MouseOver** is empty. Selected text is white on the accent background. |
| `PasswordBox` | Segoe WP 25.333, border thickness 3, transparent overhang 12, `Padding` 2. Additional content inset `3,2`. | Normal and focused fields use the same background and border roles as TextBox. **Disabled** shows a separate layer with a muted border and masked text. The template has no **ReadOnly** state. Selection uses the accent background and the contrast background brush for the characters. |
| `RichTextBox` | From 7.1, the style uses text size 20, foreground text, a transparent background, border thickness 0, and padding 0. Side margins are 12. | The template has no separate visual state groups. The content area stretches horizontally and centers vertically. |

In 7.0 and 7.1, disabled and read-only TextBox fields share an alternate layer with a nested control. In 8.0, the template keeps the text content in place and changes the borders and brushes. PasswordBox uses the same template in all three profiles.

The input context determines when the caret and on-screen keyboard appear. Microsoft recommends opening the keyboard automatically only if the user already chose to edit in the previous context. [TextBox guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202916(v=vs.105)) · [PasswordBox guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202898(v=vs.105)) · [On-screen keyboard and forms](components.md#on-screen-keyboard-and-forms)

## Slider and indicators

| Control or part | SDK 8.0 | SDK 7.0 and 7.1 |
| --- | --- | --- |
| `Slider` track | Thickness 12. Horizontal sliders have side margins of 12. Vertical sliders have top and bottom margins of 12. The unfilled track uses the system bar color. The fill uses the accent. **Disabled** sets the track opacity to 0.1 and the fill to `PhoneDisabledBrush`. | Thickness 12. The track uses the contrast background brush at 0.2 opacity. The fill uses the accent. **Disabled** works as in 8.0. |
| Slider thumb | Horizontal 12 × 24, vertical 24 × 12. Both use the foreground brush. Horizontal track and fill `Margin=0,22,0,50`, thumb margin `0,16,0,44`. Vertical track margin `18,0,18,0`, thumb margin `12,0,12,0`. | 7.0 uses a transparent `Thumb` with a scaled input area. In 7.1, the thumb measures 12 × 12. Its transparent input area measures 60 × 84 for a horizontal slider and 48 × 72 for a vertical slider. |
| Slider defaults | `Minimum=0`, `Maximum=10`, `Value=0`. The template defines **Normal**, **MouseOver** (empty), and **Disabled**. | Same values and state groups. |
| Standalone `Thumb` style | 48 × 48, margin 12, border thickness 3. The fill uses the page background color at rest, the foreground color when pressed, and a muted color when disabled. Slider defines its own thumb geometry. | Same dimensions and states. The fill uses `PhoneRadioCheckBoxBrush` at rest. |
| `ProgressBar`, **Determinate** | Track and fill height 4, side margins 12, maximum 100. The track uses `PhoneProgressBarBackgroundBrush`. The fill uses the accent. | Same height, margins, and maximum. The track uses the accent at 0.1 opacity. |
| `ProgressBar`, **Indeterminate** | Five 4 × 4 squares use the accent. The designer template controls layer visibility. The SDK calculates the motion in code. | Five 4 × 4 squares. XAML defines a 4.4 s cycle. Each square starts 0.2 s after the previous one and moves for 2.5 s. Keyframes occur at 0.5 s (EaseOut), 2 s (linear), and 2.5 s (EaseIn). |

In SDK 8.0, `v8.0/Private/System.Windows.dll` contains `ProgressBar.EnsureIndeterminateAnimations` and `RecalculateIndeterminateAnimations`. For apps with a major version above 4, the code keeps the 4.4 s cycle, the 0.2 s delay between squares, and the same three keyframes.

For an area of width `w` and a square of width `d`, the X coordinate starts at `−d−1`. The first and last keyframes use `ExponentialEase` with exponent 1.

- At 0.5 s, X reaches `(w+d)/3−d` with `EaseOut`.
- At 2 s, X reaches `2(w+d)/3−d` with linear interpolation.
- At 2.5 s, X reaches `w+1` with `EaseIn`.

These values come from static inspection of the original assembly's IL. Its SHA-256 hash is `252ca242a8f289e0720c6fd75d168a2b9de466ecda5ff4eb5f6765d6a6273c34`. [SDK 8.0 ISO](https://download.microsoft.com/download/9/3/8/938a5074-461f-4e3d-89f4-5ce2f42c1e36/wpsdkv80_enu1.iso)

The Phone 8 screen template recommends a horizontal Slider by default. Use it for continuous values such as brightness. Label the endpoints. Tick marks are optional. [Slider guide](https://web.archive.org/web/20121105044708/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh202877(v=vs.105).aspx)

ProgressBar gets its state from a separate source and accepts no input. If the operation supports cancellation, put the cancel command on the parent surface. [ProgressBar guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202917(v=vs.105)) · [Preview and save a setting](flows.md#41-preview-and-save-a-setting-with-a-slider)

## Scrolling, lists and containers

| Control | Settings and visual states |
| --- | --- |
| `ScrollViewer` | Vertical scroll bar `Auto`, horizontal scroll bar `Disabled`. Transparent background and border, border thickness and `Padding` 0. The indicator is 5 units thick and starts at opacity 0. **Scrolling** makes it opaque immediately. The template specifies a 0.5 s transition. |
| `ScrollBar` | Minimum thickness 5, padding 1. Minimum thumb length 72 along the scroll axis. The fill uses `PhoneDisabledBrush`. The control shows position. It accepts no pointer input or Tab focus. |
| `ListBox` | Transparent background and border, `Padding` and border thickness 0. Text uses `PhoneForegroundBrush`. A vertical `ScrollViewer` contains the list and disables the horizontal scroll bar. |
| `ListBoxItem` | Transparent background and border, border thickness and `Padding` 0. Content starts at the top left. **Selected** applies the accent to the content. **Disabled** sets opacity to 0.5 and makes the background transparent. **MouseOver** and **Unselected** are empty. |
| `ContentControl` | Content uses the parent's horizontal and vertical alignment. The template maps `Padding` to the content's `Margin`. |
| `ViewportControl` | The SDK 8.0 template passes content, pointer, alignment, and spacing to the view. The designer XAML has no visual state groups. |

ScrollViewer, ScrollBar, ListBox, ListBoxItem, and ContentControl each use the same template across all three profiles. The guide describes a pause of about one second after the gesture ends before the indicator hides. The 0.5 s XAML transition describes a separate stage. Item content and style determine the row height. [ScrollViewer guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202907(v=vs.105)) · [ListBox guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202882(v=vs.105)) · [Collections and direct manipulation](components.md#collections-and-direct-manipulation)

## Application in the library

Use the selected profile's dimensions and brushes for appearance. The component contract also defines the accessible name, selection behavior, keyboard controls, and focus recovery. Calculate row sizes, screen grid margins, and container height from the content. Shell controls, Toolkit controls, and Phone Store apps have separate templates. [Scrolling and axis conflicts](flows.md#10-swipe-scroll-and-axis-conflicts) · [Accessible actions and state](components.md#accessible-actions-and-state) · [Implementation checks](flows.md#end-to-end-checks-for-future-implementation)

**Sources and verification**

The default styles come from the [Windows Phone SDK 8.0](https://www.microsoft.com/en-us/download/details.aspx?id=35471). The designer directories contain the `System.Windows.xaml` templates. `ThemeResources.xaml` defines the values for the light and dark themes. [Theme resource directory](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769552(v=vs.105))

The files came directly from Microsoft's original ISO without an SDK installation. The MSI File, Component, and Directory tables confirmed the files and their paths. Both CAB files matched the SHA-1 hashes in Microsoft's official installer manifest. [SDK 8.0 ISO](https://download.microsoft.com/download/9/3/8/938A5074-461F-4E3D-89F4-5CE2F42C1E36/wpsdkv80_enu1.iso) · [Installer with manifest](https://download.microsoft.com/download/9/3/8/938a5074-461f-4e3d-89f4-5ce2f42c1e36/WPexpress_full.exe)

- **8.0** used the CAB in `packages/MobileTools/wpsdkcore` (SHA-1 `e4e41cff011bf11c53a3ebf216253aa042706660`). All three template copies matched each other.
- **7.0 and 7.1** used the CAB in `packages/MobileTools/wpsdk` (SHA-1 `03dea4b5f0084cfe3e3e786dac946107dc246a57`). In each compatibility profile, all 20 copies for the theme and accent combinations matched that profile's base template byte for byte.

The design guides and APIs clarify gesture behavior and selection limits. The indeterminate progress values also account for the animation that the SDK creates in code. [Phone 7 guide](sources.md#2010-pdf-page-map) · [Phone 8 and 7.1 controls checklist](windows-phone-archive.md#controls)
