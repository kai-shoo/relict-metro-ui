# Visual Specifications for Windows Phone Toolkit

Look up control sizes, brushes, and visual states in Microsoft's Silverlight Toolkit templates for Windows Phone 7 (WP7) and Windows Phone 8 (WP8). Named samples show how apps style their own controls.

[Table of contents](../README.md) · [Toolkit components](components.md#windows-phone-toolkit-extensions) · [XAML theme resources and units](foundations.md#phone-8-silverlight-geometry-and-theme-resources) · [Silverlight controls](silverlight-controls.md) · [Phone 8.1 Store controls](store-81-visual-specs.md)

Dimensions use XAML layout units. The notation `Phone…` identifies SDK theme resources. Literal dimensions, colors, and opacity values apply to the specified template. Sizes with the `d:` prefix apply only in the designer.

[Toolkit release](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/README.md) · [WP7 theme dictionary](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Themes/Generic.xaml) · [WP8 theme dictionary](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml)

## ToggleSwitch

| Part | Specification |
| --- | --- |
| Layout | The grid has insets `12,5,12,42`. The header and value occupy two rows on the left. The switch spans both rows on the right. The header uses `PhoneFontFamilyNormal`, `PhoneFontSizeNormal`, and `PhoneSubtleBrush`. The value uses `PhoneFontFamilyLight`, `PhoneFontSizeLarge`, and `PhoneForegroundBrush`. [WP8 row template](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L235-L316) · [WP7 row template](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Themes/Generic.xaml#L233-L314) |
| Track and thumb | The transparent `SwitchRoot` measures 136 × 95. `SwitchTrack` is 89 wide. The color band is 34 high and has border thicknesses of 3 and 4. The mask measures 77 × 20. The thumb measures 28 × 38 with margin `-4,0` and an inner border of thickness 2. [WP8 switch geometry](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L192-L228) |
| Visual states | The horizontal offset is 0 in `Unchecked` and 69 in `Checked`. Each transition takes 50 ms. The band uses `PhoneAccentBrush`, the mask uses `PhoneBackgroundBrush`, and the border and thumb center use `PhoneForegroundBrush`. In `Disabled`, the band uses the foreground color. The switch, header, and value have opacity 0.3. [WP8 switch states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L111-L191) · [WP8 row states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L252-L270) |

In `Dragging`, the handlers keep the horizontal offset within the track. To calculate the right limit, they subtract the thumb width and its horizontal margins from the track width. [Drag handlers](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/Primitives/ToggleSwitchButton.cs#L266-L341)

## ListPicker

| Part | Specification |
| --- | --- |
| Form field | Transparent background. Text and border use `PhoneForegroundBrush`. Border thickness is `PhoneBorderThickness`, text size is `PhoneFontSizeMediumLarge`, and the outer margin is `PhoneTouchTargetOverhang`. The header uses `PhoneSubtleBrush` and `PhoneFontSizeNormal` with a bottom inset of 8. The list area inside the border has a minimum height of 46. [WP8 field and list area](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L672-L774) |
| Field and item states | `Highlighted` uses `PhoneTextBoxForegroundBrush` for text, `PhoneTextBoxEditBackgroundColor` for the background, and `PhoneTextBoxEditBorderBrush` for the border. `Disabled` uses a transparent background and `PhoneDisabledBrush` for the border and value. When the list expands in the form, each item has horizontal padding of 8 and vertical padding of 10. The selected item uses `PhoneAccentBrush`. [WP8 field and item states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L686-L813) |
| Full-screen selection | The page background uses `PhoneChromeBrush`. The header uses `PhoneFontFamilySemiBold`, `PhoneFontSizeMedium`, and insets `24,12,12,12`. List insets are `24,12,0,0`. The multiple-selection row uses `PhoneFontFamilyLight` at size 43. The WP8 row has its own CheckBox with a 32 × 32 border, a 23 × 21 check mark, and a 16 × 16 square for the mixed state. The text has a left inset of 12. [CheckBox geometry](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/ListPicker/ListPickerPage.xaml#L94-L124) · [Full-screen page markup](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/ListPicker/ListPickerPage.xaml#L172-L210) |

When the list expands in the form, its height and offset change over 200 ms. The animation uses ExponentialEase in EaseInOut mode with exponent 4. [Height and position](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ListPicker/ListPicker.cs#L603-L640)

The full-screen list scrolls to the selected item in single-selection mode or the first selected item in multiple-selection mode. It then shows the title and rows. See [position and animation](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/ListPicker/ListPickerPage.xaml.cs#L129-L161) for the sequence. See [ListPicker in a form](components.md#listpicker-in-a-form) for confirmation, cancellation, and the threshold for full-screen selection.

## DatePicker and TimePicker

| Part | Specification |
| --- | --- |
| Form row | The button shows the current value and is 72 high. It has a transparent background. The text and border use `PhoneForegroundBrush`. The border thickness is `PhoneBorderThickness`. The label uses `PhoneSubtleBrush` and insets `12,0,12,-4`. The SDK button template defines the visual states. [WP8 pickers](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L600-L670) · [WP7 pickers](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Themes/Generic.xaml#L605-L675) |
| Picker page | The background uses `PhoneChromeBrush` with 32 units of space at the top. The header uses `PhoneFontFamilySemiBold`, `PhoneFontSizeMedium`, and insets `24,16,24,24`. The locale pattern sets the column order. Each column is 148 wide with `ItemSize=148,148` and `ItemMargin=6`. Cells have padding of 6. Numbers use SemiBold at size 54. Secondary date text uses Normal at size 20. [WP8 date page](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/DateTimePickers/DatePickerPage.xaml#L29-L164) · [WP8 time page](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/DateTimePickers/TimePickerPage.xaml#L29-L148) · [Column order](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/DateTimePickers/DateTimePickerPageBase.cs#L70-L83) |
| WP7 cells | `LoopingSelectorItem` uses `PhoneForegroundBrush`, padding of 6, and a border of thickness 2 in `PhoneInactiveBrush`. In `Expanded`, cell opacity is 1, text opacity is 0.6, and the fill is transparent. `Selected` applies an opaque `PhoneInactiveBrush` fill. The transition takes 200 ms. [WP7 cell states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Themes/Generic.xaml#L552-L603) |
| WP8 cells | The base style uses `PhoneSubtleBrush` for text and padding of 6. In `Expanded`, the border has a thickness of 3 and uses `PhoneSubtleBrush` at 0.8 opacity. In `Selected`, the border becomes transparent. The cell uses `PhoneAccentBrush` for the background and white for the text. The transition between `Normal` and `Expanded` takes 330 ms. [WP8 cell states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L536-L596) |

DatePicker shows numbers and localized month or day names. WP7 sets `PhoneSubtleBrush` directly on the month and day labels. In WP8, the container state sets their color. [WP7 date page](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/DateTimePickers/DatePickerPage.xaml#L85-L164)

The Application Bar contains Done and Cancel. Done returns the selected date or time. Cancel closes the page without applying the selection. Back closes the picker page first. [WP8 date page and commands](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/DateTimePickers/DatePickerPage.xaml#L169-L186) · [Done, Cancel, and Back](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/DateTimePickers/DateTimePickerPageBase.cs#L149-L187)

## ContextMenu

| Part | Specification |
| --- | --- |
| Menu surface | Command list insets `0,18,0,28`. The dark theme uses an opaque white background and a black border. The light theme uses an opaque black background and a white border. The template gives the border strips a minimum width and height of 2. Item text uses `PhoneBackgroundBrush`. [Menu surface](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L318-L325) · [Borders and items](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L444-L475) · [Theme colors](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ContextMenu/ContextMenu.cs#L494-L517) |
| Item and separator | Items use `PhoneFontFamilySemiLight`, `PhoneFontSizeLarge`, and insets `25,10,0,10`. Disabled content has opacity 0.5. The separator is 3 high and uses `PhoneBackgroundBrush` with insets `20,4,20,4`. [Item and separator](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L469-L515) |
| Position and motion | In portrait, the menu spans the page width. In landscape, the base width is 480. The layout subtracts 72 at the edge of a visible System Tray or Application Bar. It subtracts another 8 from the inner width in landscape. The opening animation finishes along the first axis at 300 ms and the second at 420 ms. Each orientation has forward and reverse variants. [Width constants](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ContextMenu/ContextMenu.cs#L36-L55) · [Position and width](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ContextMenu/ContextMenu.cs#L1034-L1064) · [Opening states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L325-L440) |

## LongListSelector and group overview

The WP7 Toolkit template uses `PhoneBackgroundBrush` and stretches the content of each `ListBoxItem` across the available width. The app defines the appearance of group headers and overview tiles. [WP7 LongListSelector template](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Themes/Generic.xaml#L534-L550)

Microsoft's [**Buddies** sample](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/PhoneToolkitSample/Samples/LongListSelectorSample.xaml#L111-L152) uses two sizes for group navigation.

- **Group overview** tiles measure 99 × 99 with a margin of 6. A Semibold letter at size 48 sits at the bottom left. Tiles for empty groups do not respond to hit testing.
- **Main list** headers use a 62 × 62 accent square with margin `12,8,0,8`. A Semilight letter at size 48 aligns with the bottom edge and has a left inset of 8.

The WP8 `LongListMultiSelector` sample uses the same dimensions for letter tiles and group headers. The control uses the WP8 SDK's `phone:LongListSelector` as its internal container. [WP8 group templates](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/PhoneToolkitSample8/Samples/LongListMultiSelectorSample.xaml#L55-L87) · [WP8 internal container](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L2011-L2040)

## HubTile

HubTile is an interactive tile on an app screen. The Toolkit converters define four sizes. [Width and height](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/HubTile/HubTileConverters.cs#L63-L149)

| Size | Width × height |
| --- | --- |
| `Default` | 173 × 173 |
| `Small` | 99 × 99 |
| `Medium` | 210 × 210 |
| `Large` | 432 × 210 |

The default background uses `PhoneAccentBrush`. The text is white (`#FFFFFFFF`). [Dimensions and default brushes](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L907-L929)

The `Expanded`, `Semiexpanded`, `Collapsed`, and `Flipped` states control the header position, visible side, and image. The 180° flip and several position transitions take 850 ms. [Transitions and visual states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L979-L1062)

- On the **front**, the header aligns with the bottom edge. It uses Normal at size 41, line height 39, and insets `10,0,0,6`.
- On the **back**, notification text uses `PhoneFontSizeLarge` with line height 32. The message uses `PhoneFontSizeNormal` with line height 23.333.

[Typography and spacing](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1081-L1130)

## CustomMessageBox and Rating

| Control | Specification |
| --- | --- |
| CustomMessageBox | The inner grid is 480 wide. The background uses `PhoneChromeBrush` and the text uses `PhoneForegroundBrush`. The Title field uses SemiBold with insets `24,16,24,-6`. The message header uses `PhoneFontSizeLarge`, SemiBold, and insets `24,8,24,0`. Body text uses `PhoneFontSizeMedium`, Semilight, and insets `24,11,24,0`. Two equal columns hold the buttons. Insets are `12,0,0,12` on the left button and `0,0,12,12` on the right. [CustomMessageBox template](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1524-L1604) |
| Rating | Base size 215 × 43. The drag tooltip measures 35 × 30. It appears in 100 ms and disappears in 300 ms. The visible portion of the filled layer shows the rating. [Rating template](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1607-L1659) |

## PhoneTextBox and AutoCompleteBox

| Control | Specification |
| --- | --- |
| PhoneTextBox | The field uses `PhoneFontFamilyNormal` and `PhoneFontSizeMediumLarge`. The background and border use `PhoneTextBoxBrush`. Selection uses `PhoneAccentBrush` for the fill and `PhoneTextBoxSelectionForegroundBrush` for the text. Focus applies `PhoneTextBoxEditBackgroundBrush` and `PhoneTextBoxEditBorderBrush`. When the character counter appears, the bottom inset increases by 27. The counter reaches opacity 0.6 and moves 32 units along the Y axis in 350 ms. The action button area measures 84 × 72 and the icon measures 26 × 26. [Field brushes and focus](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1309-L1372) · [Character counter](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1374-L1433) · [Button area and icon](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1494-L1504) |
| AutoCompleteBox | A nested TextBox handles editing and gets its brushes, font, and `InputScope` from the control. Field insets are `6,0,6,4`. Suggestion content insets are `8,7`. A Popup shows results in a ListBox with a white background and a `PhoneTextBoxEditBorderBrush` border. The list has a vertical inset of 8 inside the border. [Field and suggestion list](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L817-L871) |

## ExpanderView and LongListMultiSelector

| Control | Specification |
| --- | --- |
| ExpanderView | The left column is 41 wide. The content has an inset of 11 and a vertical line of thickness 3 in `PhoneSubtleBrush`. The collapsed list has zero height and opacity. Expanding the list restores its measured height. Both transitions take 150 ms. The content moves up by 35 when the list collapses. [Layout and expansion states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1150-L1231) · [Line and insets](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1257-L1300) · [Height calculation](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ExpanderView/ExpanderView.cs#L458-L481) |
| LongListMultiSelector | The WP8 row template defines `Closed`, `Exposed`, and `Opened`. The side hint area is 24 wide. The hidden check mark has an X offset of −58. Opening the row moves the check mark to 0 and shifts the row content from 24 to 86. Entering selection mode takes 150 ms from the closed state and 300 ms from the hint state. [Row motion and states](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1803-L1945) · [Side hint and check mark](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Themes/Generic.xaml#L1962-L2000) |
