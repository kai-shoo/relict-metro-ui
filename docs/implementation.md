# Implementation coverage

Use the [Component API reference](api.md) to find the tags in the current build. [Components and contracts](components.md) and [User flows and behavior](flows.md) also describe complete screens, app behavior, and integration with the system shell.

| Area | Available in the web library (0.4.3) | What to check on a device or with a host |
| --- | --- | --- |
| Pages and navigation | Frame, Page, Pivot, LockablePivot, SelectorBar, NavigationView with top or side navigation, BreadcrumbBar, Panorama, Phone Hub, Desktop Hub, TabView, and ListDetails. Dropping a tab outside the row asks the host to open a window. Dropping it into another window’s tab row transfers the session. | On a physical desktop, drag a tab outside the page. Check how the system handles the drop. |
| Commands and overlays | AppBarButton, AppBarToggleButton, AppBarSeparator, CommandBar, CommandBarFlyout, Dialog, Flyout, MenuFlyout, ContextMenu, Popup, TeachingTip, SplitButton, DropDownButton, Tooltip, MetroBackScope, MetroKeyboardScope, and MetroFormViewport. | Test the system Back gesture and the on-screen keyboard on a physical mobile device. |
| Collections | ScrollViewer, Expander, ListBox, ListView, GridView, LongListSelector with Quick Jump, TreeView, FlipView, PipsPager, SemanticZoom, ItemsView, ItemsRepeater, AnnotatedScrollBar, SwipeControl, RefreshContainer, ReorderList, CrossSlide, CollectionTransfer, and MetroSelectionSet. CrossSlide can start a transfer at the second gesture threshold. CollectionTransfer can move or copy a group in one transaction. | Check for conflicts between gestures and scrolling on physical devices. |
| Forms and input | Button, ToggleButton, RepeatButton, Hyperlink, CheckBox, Radio, RadioGroup, ToggleSwitch, ComboBox, TextBox, PasswordBox, AutoSuggestBox, SpeechTextBox, Slider, NumberBox, Rating, DatePicker, TimePicker, ListPicker, RecurringDaysPicker, CalendarView, CalendarDatePicker, ColorPicker, RichEditBox, FilePicker, ShareButton, InkCanvas, and CameraCapture. With `presentation="phone"`, DatePicker and TimePicker open a page with scrolling columns. | Test a physical camera and pen. Check native speech recognition and the system Share menu. |
| Status and shell integration | ProgressBar, ProgressRing, InfoBar, InfoBadge, TransferControl, StatusBar, Tile, TileBoard, LiveTile, HubTile, Toast, NotificationCenter, and Reminder. Host adapters support tile pinning and lock screen updates. MetroReminderScheduler sends requests to the host. Browser support includes notifications, activation from a notification, and the Badging API. | Test the native scheduler, system tiles, and lock screen. Click a notification in the system shell. Check the app badge. |
| Content and layout | SplitView, TwoPaneView, TextBlock, RichTextBlock, Label, Grid, StackPanel, WrapPanel, Canvas, Border, ContentControl, ContentPresenter, Icon, AnimatedIcon, Shape, PersonPicture, Image, ImageBrush, MultiScaleImage, MediaPlayer, MapView, WebView, TitleBar, TableView, Chart, SlideInEffect, TiltEffect, TurnstileFeatherEffect, and NavigationTransition for Frame. | Check layouts on physical displays. Test changes in device permissions. Check maps with external map providers. |

The library maps several [Windows Phone Toolkit features](components.md#windows-phone-toolkit-extensions) to existing web components. `metro-dialog` implements the common contract for ContentDialog, MessageDialog, and CustomMessageBox. AutoSuggestBox supplies search suggestions. TextBox provides the phone text field. LongListSelector supports multiple selection and group selection. Use ProgressBar in indeterminate mode for the Toolkit’s PerformanceProgressBar pattern. MapView supports markers and location requests.

Try these examples in the browser.

- Use Back to close overlays in the [note editor](../examples/editor/). Switch documents and check which commands are available.
- Confirm a photo in [Camera](../examples/camera/).
- Transfer selected records in [Collections](../examples/collections/).
- Queue a revision locally in [Survey drafts](../examples/drafts/).
- Explore the two layouts in the [photo gallery](../examples/photos/).
- Select a location on the [map](../examples/map/).
- [Launch the app](../examples/launch/) from a saved route or a direct link.

The full Vitest Browser Mode suite runs in Chromium. It includes touch emulation and comparisons with reference screenshots. Selected tests for navigation, forms, collections, effects, and examples also ran in Firefox and Playwright WebKit. Camera tests use a test video stream. The suite checks host contracts separately from operating system features. See the [end-to-end checks in the design guide](flows.md#end-to-end-checks-for-future-implementation).

- The [Workspace](../examples/workspace/) test uses native browser drag and drop to move a tab outside its row. The test for transfers between windows uses drag data from the Chromium DevTools Protocol (CDP).
- The [contact editor](../examples/keyboard/) tests simulate the state and size of the on-screen keyboard.
- The [Notifications](../examples/notifications/) tests grant permission in Chromium. A service worker delivers the notification. The test dispatches a `notificationclick` event to the worker. For a cold start, it opens the destination separately after the worker calls `openWindow`. Click a notification in the system shell to verify that the shell allows the window to open.

## End-to-end examples

- [Start](../examples/start/) fits pairs of tile columns to the container. Change the window width or select **More tiles**. Hover over a tile and click the lower arrow. Check that the tile changes size without opening its link. Move a tile, make a folder, and reload the page. Return to the original width to check the saved positions.
- [Projects](../examples/navigation/) keeps the top navigation in sync with Frame. The menu expands in a narrow container. The app handles Back.
- [Collections](../examples/collections/) transfers selected records from several lists to one group. Keyboard, mouse, and CrossSlide input use the same transaction. The tests emulate touch through CDP.
- [Shell activation](flows.md#27-shell-activation-and-a-shared-player) in the [radio archive](../examples/music/) opens the requested recording once after sign-in. The user can cancel sign-in. A replaceable local adapter demonstrates the authentication contract. Search results and recent recordings share one player.
- The Survey drafts app saves each revision locally. The open page submits revisions over HTTP with an idempotency key. After a reload, the app checks receipts. It can open offline after the first visit. The demo server keeps receipts in process memory. See the [submission contract](../examples/drafts/README.md).
- [Clipboard](../examples/clipboard/) commands check the document, text, and selection before applying an edit. In [Annotations](../examples/annotations/), field sheets store ink strokes by page. The annotation list restores focus and scroll position. Browser tests cover `ClipboardEvent`, the clipboard adapter, and pen emulation.
- In [Import](../examples/imports/), the Share Target service worker parsed a real multipart request in Chromium. The preview and destination picker use IndexedDB. The test provides a `launchQueue` implementation and calls the app’s file handler. Installation and activation from the system menu still need a shell integration test.
- The [Selection across groups](../examples/collections/selection.html) example checks record availability over HTTP before adding records to the queue. It lists the names of skipped records. Each addition gets a unique key, even if the record is already in the queue. Back returns focus to the selection button.

<a id="flows-and-verified-limits-in-020"></a>
<a id="flows-and-verified-limits-in-030"></a>
<a id="flows-and-verified-limits-in-040"></a>
<a id="flows-and-verified-limits-in-041"></a>
<a id="flows-and-verified-limits-in-042"></a>

## Flows and verified limits in 0.4.3

| Flow | What to check in the browser |
| --- | --- |
| Phone Hub and Desktop Hub | In [Phone Hub](../examples/phone-hub/), use the keyboard to change sections. The first visible section determines the commands and the CommandBar mode. In [Desktop Hub](../examples/phone-hub/desktop.html), use SemanticZoom to go to a section. Cards remain available if Help fails to load. |
| Connected transition | In the [photo gallery](../examples/photos/), open a photo. A stable key connects the card to the detail view. If the matching card is out of view or missing, the page fades in. Back restores focus. Reduced motion preserves the route. |
| Forms and speech | In the [inspection form](../examples/form/), Back cancels an unconfirmed date. If you choose **Save and leave**, navigation resumes only after a successful save. In the [voice directory](../examples/speech/), a confirmed phrase, a button, typed text, and a direct link open the same record. A test adapter supplies speech recognition results. |
| Camera and photo editor | In [Camera](../examples/camera/), reopen a photo by URL after a reload. The app reads it from IndexedDB. Rotation saves a separate PNG and preserves the original. Tests cover file input, a test video stream, and the return to the app. |
| Collections | In the [request list](../examples/refresh/), check the first load, cancellation, and retry after a network failure. Check the scroll anchor and focus after records change order. In [Offline files](../examples/offline/), the group checkbox and command bar share one selection. Cache Storage keeps selected files available offline. |
| Settings | In [Appearance](../examples/appearance/), change the system theme while editing a number. The field keeps its value, focus, and text selection. Brightness changes affect the preview. If a save fails, retry with the same draft. |

The [component catalog](../examples/catalog/) shows the import, HTML, and a working example for each of the 120 registered tags. A test compares this list with the npm package exports. See the [Component API reference](api.md).

The browser tests ran on Linux. For the form, Chromium exposed the field’s accessible name, external description, error, and status change through AT-SPI. Orca 51.1 produced speech for the field and the save confirmation. In the request list, the result count changed once. Two subsequent responses left it unchanged. Orca announced the count once. These checks used the text of the speech output.

Accessibility checks with axe-core 4.14.1 covered names and contrast in the examples. The catalog name check accounts for child text in an expanded tree item and changing content on LiveTile faces. Chromium’s accessibility tree gives the parent and child separate names. Tile links keep a stable destination name. A separate status reports count updates.

These runs did not cover a physical camera or pen, the system Back gesture, the installed shell, or Safari on physical devices.
