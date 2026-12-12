# Components and contracts

[Table of contents](../README.md) · [Principles](foundations.md) · [User flows](flows.md) · [Sources](sources.md)

Start with the task you want to support. Use the map to choose components and see what state they share. Follow a task link for the steps and checks.

The library contracts describe how components, app code, and host services work together. Platform notes keep Microsoft’s control names so you can find the original guidance. Check the platform and version before you apply a rule. APIs and behavior vary across Windows Phone, Windows Store, and WinUI.

[Visual specifications by family](../README.md#visual-specifications) · [Phone 8 and 7.1 control checklist](windows-phone-archive.md#controls) · [Phone 8.1 Store app controls](windows-phone-archive.md#windows-phone-81-store-apps)

## Component interaction map

| Task | Components | What to pass or keep | Primary source |
| --- | --- | --- | --- |
| [Open details and return](flows.md#1-open-details-and-return-to-the-overview) | Panorama or Phone Hub, Frame, Page | Pass the item key from the preview. On return, restore the section, scroll anchor, and focus for that visit. | [List with details drilldown](https://web.archive.org/web/20141006051436id_/http://msdn.microsoft.com/en-us/library/windows/apps/dn596115.aspx) |
| [Update commands for the current section](flows.md#25-phone-hub-and-current-section-commands) | Phone Hub, CommandBar | Use the first visible section to choose the page commands and the bar mode. | [SectionsInViewChanged example](https://blogs.windows.com/windowsdeveloper/2014/07/22/tips-and-tricks-for-using-xaml-controls-in-your-universal-windows-apps/) |
| [Switch filters](flows.md#2-use-pivot-to-switch-filters) | Pivot, ListView | Pass the filter key to the list. Keep the scroll position for each view. The WinJS sample locks Pivot during multiple selection. | [WinJS on Phone 8.1](https://blogs.windows.com/windowsdeveloper/2014/04/18/winjs-on-windows-phone-8-1/) · [Sample source](windows-phone-archive.md#sample-source-analysis) |
| [Navigate the app and the document](flows.md#4-top-level-items-and-document-position) | NavigationView, Frame, BreadcrumbBar | Use NavigationView for top-level destinations and BreadcrumbBar for ancestors. Match the selected navigation item to the active route. | [Navigation basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics) |
| [Confirm a command](flows.md#5-overflow-context-commands-and-confirmation) · [Handle Back](flows.md#3-back-closes-the-current-context) | CommandBar, MenuFlyout, ContentDialog | Pass the command, target key, and trigger to the overlay. Check the dialog result before you act. Restore focus on close. | [Command bar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/command-bar) · [ContentDialog](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs) |
| [Jump to a group](flows.md#6-long-lists-group-navigation-and-selection) | LongListSelector with JumpList, or SemanticZoom | Return a group key from the overview. Find that group in the current data and scroll to it. | [LongListSelector in Phone 8](https://blogs.windows.com/windowsdeveloper/2013/05/23/windows-phone-8-xaml-longlistselector/) · [Semantic Zoom](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/semantic-zoom) |
| [Show a list and details](flows.md#7-list-and-details-on-narrow-and-wide-screens) | ListView, details pane, adaptive layout | Keep the selected record key when the layout switches between one pane and two. | [List/details](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details) |
| [Search with suggestions](flows.md#8-search-and-suggestions) | AutoSuggestBox, results list, Frame | Update the query as the user types. When the user accepts a suggestion, open the result or search for the selected value. | [Auto-suggest boxes](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/auto-suggest-box) |
| [Keep a form visible above the keyboard](flows.md#32-forms-and-the-on-screen-keyboard) | Field, form, ScrollViewer, on-screen keyboard | Use the area the host reports. Keep the draft and scroll the active field and its validation message into view. | [Touch keyboard](https://learn.microsoft.com/en-us/windows/apps/develop/input/respond-to-the-presence-of-the-touch-keyboard) |
| [Preview and save a setting](flows.md#41-preview-and-save-a-setting-with-a-slider) | Slider, numeric field, preview, form | Use the same valid value for both inputs. Preview the draft and save it when the user confirms the form. | [Guidelines for sliders](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465473.aspx) |
| [Return from a system picker](flows.md#14-system-pickers-share-and-the-app-boundary) | Draft page, system picker, host | On reactivation, pass the selected file or cancellation to the restored draft. | [File picker sample source](windows-phone-archive.md#sample-source-analysis) |
| [Resolve gesture conflicts](flows.md#10-swipe-scroll-and-axis-conflicts) · [Open a map](flows.md#26-open-a-map-and-return-to-a-selected-location) | Pivot or Hub, ScrollViewer, interactive map | Let one container handle horizontal swipes. Give the map its own page for panning. | [Phone Hub](https://web.archive.org/web/20140408233046id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596112.aspx) |
| [Refresh a list and handle empty results or errors](flows.md#11-refresh-empty-state-and-error) | RefreshContainer, list, ProgressRing, InfoBar | Track the request and its result. Preserve the list anchor. On failure, show the error and offer a retry. | [Pull-to-refresh](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pull-to-refresh) · [InfoBar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/infobar) |
| [Open a tile](flows.md#12-tile-pinning-updates-and-activation) · [Open a notification](flows.md#13-toast-notification-center-and-reactivation) | Secondary tile, notification, host, Frame | Resolve the destination from the host against current app data before you open the page. | [Tile design guidelines for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj662929(v=vs.105)) · [Phone 8.1 samples](windows-phone-archive.md#windows-phone-81-samples-from-msdn-code-gallery) |
| [Close or transfer a document tab](flows.md#40-close-and-transfer-document-tabs) | TabView, window, document session | Keep tab order in the window. Pass the session key to the receiving window and wait for acceptance. | [Tab view](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/tab-view) |

[State owners](flows.md#state-owners) · [End-to-end checks for future implementation](flows.md#end-to-end-checks-for-future-implementation)

## Navigation surfaces

| Surface | When to use it | How it works |
| --- | --- | --- |
| **Frame / Page** | Separate destinations with a history of visits | Frame tracks routes and visits. A Page provides a title, content, commands, and rules for leaving. Opening another item can add a history entry. |
| **Panorama** (Phone 7–8 Silverlight) | An overview of different kinds of content | The background, title, section headers, and content move in layers across a wide canvas. Previews, rows, and links open details or dedicated pages. |
| **Phone Hub** (Phone 8.1 Store) | An app overview with links to related areas | Each HubSection has its own content and an optional header. Microsoft recommended portrait orientation, up to five sections, and a minimized app bar. Three or more sections wrap around. Return to the last section on re-entry. |
| **Desktop Hub** (Windows 8.1 Store) | Several ways into a large collection | Sections provide top-level navigation. A section header can open a separate page. |
| **Pivot / PivotItem** | Peer views of one context, such as inbox filters | Select a header or swipe horizontally on Phone. Scroll the list vertically. The 8.1 guide recommends wraparound, at most four or five views, and headers of one or two words. Keep an empty view if it can receive data later. |
| **NavigationView** (WinUI) | Persistent navigation to the main areas of an app | Place items at the top or side. Connect activation to Frame. Update selection after Back or a deep link. |
| **SelectorBar** (WinUI) | A few distinct views in the same area | Show the selected item and switch the view in place. |
| **TabView** (WinUI) | Independent documents or work areas | Keep each tab’s context, address, and document state separate. Control when tabs open, close, or become active. |
| **BreadcrumbBar** (WinUI) | A path through a hierarchy | Select an ancestor to go up the hierarchy. Use Back to retrace visits. |
| **List/details** (WinUI pattern) | A collection and details for one item | Show the list or details in a narrow layout. Show both panes and highlight the selected row in a wide layout. Keep the same selectedId in the app model for both layouts. |

[Panorama and Pivot in the SDK](sources.md#windows-phone-8-and-windows-8) · [Windows 8.1 UX guidelines, pp. 119–135 and 161–164](sources.md#2014-pdf-page-map) · [Navigation basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics) · [WinUI navigation](sources.md#winui-control-reference-links)

### Hub for Windows Store 8.1

The Windows 8.1 desktop Hub had a shared header and an optional hero area for featured content. Each section had its own data. Hub loaded the visible sections first and deferred the rest. In a narrow window, the app could stack sections vertically.

An interactive header displayed a chevron and raised an event when the user selected it. The app opened the full section on a separate page and saved the scroll position. Semantic Zoom could show an overview of the sections. [Hub overview from the Windows team](https://blogs.windows.com/windowsdeveloper/2014/02/05/introducing-the-new-hub-control-for-heterogeneous-data/)

| Part | Responsibility in the library |
| --- | --- |
| Shared header and hero | Identify the collection and highlight featured items. Expose a command or destination for each interactive item. |
| Section header | Name the section so users can identify it as they read, move focus, or navigate. |
| Interactive section header | Provide an accessible action to open the full section. Pass the section key, position, and focus target for the return trip. |
| Section body | Load and display data. Handle local actions. If the request fails, show the section status and offer a retry. |
| Section overview | Use the same key in the overview and the section. Track visits to detail pages in Frame. |

[Hub scenario with heterogeneous data](flows.md#24-hub-with-mixed-data-and-partial-loading)

### Windows Phone 8.1 XAML and WinJS surfaces

Use the measurements for the specific XAML template or early WinJS version you target. [Visual specifications for Phone 8.1 Store apps](store-81-visual-specs.md)

The Visual Studio team mapped Silverlight Panorama to Windows Runtime XAML Hub on Phone 8.1. Phone XAML also offered Pivot, WebView, and ContentDialog. Of these controls, desktop Windows Store 8.1 supported Hub and WebView. Projects could share data and navigation context while using different views. Microsoft’s sample used an on-screen Back button in the Windows header and handled the hardware Back button on Phone. [XAML templates and control comparison](https://devblogs.microsoft.com/visualstudio/authoring-windows-8-1-apps-in-xaml/) · [Shared pages and controls](https://blogs.windows.com/windowsdeveloper/2014/07/22/tips-and-tricks-for-using-xaml-controls-in-your-universal-windows-apps/)

Phone Hub in XAML scrolled horizontally. Each section occupied 90% of the window width by default. A Hub with two sections did not wrap around. The app used `SectionsInViewChanged` to track the visible sections. In Microsoft’s sample, AppBar showed the primary command in compact mode while the recent items section came first. Otherwise, the bar used minimal mode. [Phone Hub guidance](https://blogs.windows.com/windowsdeveloper/2014/07/22/tips-and-tricks-for-using-xaml-controls-in-your-universal-windows-apps/) · [Phone Hub and current section commands](flows.md#25-phone-hub-and-current-section-commands)

The Phone Hub background, title, section headers, and content moved independently. Keep the title legible over every part of the background. Move controls that need horizontal gestures to a separate page. For example, let a static preview open an interactive map. Back returns to the same Hub section. [Phone Hub guidelines](https://web.archive.org/web/20140408233046id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596112.aspx) · [Gesture conflicts](flows.md#10-swipe-scroll-and-axis-conflicts)

WinJS 2.1 added Pivot on Phone. A Pivot could contain a ListView. Phone WinJS 2.1 omitted Flyout, Menu, NavBar, SearchBox, SettingsFlyout, Tooltip, and BackButton. Specify the platform and framework when you describe control support. [WinJS on Windows Phone 8.1](https://blogs.windows.com/windowsdeveloper/2014/04/18/winjs-on-windows-phone-8-1/)

Microsoft’s Windows Runtime 8 migration guide maps Silverlight controls to their counterparts. PhoneApplicationFrame and NavigationService correspond to Frame, PhoneApplicationPage to Page, Panorama to Hub, LongListSelector to SemanticZoom, and ApplicationBar to CommandBar. Silverlight app bar icons map to `PrimaryCommands` and menu items to `SecondaryCommands`. Check the behavior of each control on the target platform. [Class comparison table](https://learn.microsoft.com/en-us/previous-versions/windows/apps/dn800286(v=win.10))

The Phone 8.1 Pivot guide reserves horizontal gestures for switching panels. Vertical lists and links remain interactive. Use Frame to open a separate page for an independent task that needs text input, a map, or its own horizontal gesture. [Pivot guidelines](https://web.archive.org/web/20140413025235id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596104.aspx) · [Gesture conflicts](flows.md#10-swipe-scroll-and-axis-conflicts)

### Library contract for pages and sections

In Phone 8.1, a Frame entry represented a destination such as a Hub overview or a detail page. Splash screens, sign-in dialogs, and error screens were temporary. Switching Pivot panels or changing the item in a detail view updated page state. Back dismissed the overlay or returned to the previous page in Frame. [Pages, screens, and item enumeration in MSDN](https://web.archive.org/web/20140501211142id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596119.aspx)

- **Page.** Supply the route identifier, parameters, optional header, content, and commands. Define how to handle Back and restore focus. Handle navigation requests, successful arrivals, and departures. A form can block navigation until the user confirms.
- **Panorama and Hub.** Give sections stable identifiers and headers. Choose the initial section, optional shared background, and wraparound policy. Keep the drag offset separate from the app’s sectionId. Update that key when the surface settles. Save the section and scroll anchor before a preview opens another route. By default, Phone Hub wraps with three or more sections. The library also lets you set the policy explicitly.
- **Pivot.** Keep loading and scroll state for each view. When the user switches views with a header, the keyboard, or a swipe, Pivot updates `value` and emits one `metro-change` event. Programmatic assignment updates the view silently. Visual copies at the wraparound boundary stay outside the reading and focus order. If you remove or disable the active item, Pivot selects the first enabled item in markup order. With no enabled items, `value` is an empty string.
- **Hub and Pivot.** On Phone 8.1, use a link or row in Hub to open a separate page with Pivot. Give a map, carousel, or slider its own route if it needs the same gesture axis. The Phone 7 guide distinguishes Panorama sections that scroll vertically from wide horizontal sections. The 2014 guide sets separate rules for Phone Hub.
- **Modern profile.** WinUI guidance recommends SelectorBar or NavigationView for Windows 11 scenarios that formerly used Pivot. The Metro profile keeps adjacent headers visible and supports swiping. Use the chosen profile’s layout and overflow rules. [Pivot in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pivot)

### Restrictions on Windows Phone versions

The March CTP guide expected developers to build Panorama and Pivot themselves. The July v2.0 guide announced plans for controls and templates for both patterns. [CTP control list, pp. 29–31](https://web.archive.org/web/20100326152152id_/http://download.microsoft.com/download/D/8/6/D869941E-455D-4882-A6B8-0DBCAA6AF2D4/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20Series.pdf#page=33) · [Panorama in v2.0](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=83) · [Pivot in v2.0](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=88)

| Container | Primary source rules |
| --- | --- |
| Panorama, Phone 8 Silverlight | Use portrait orientation. Wrap between the first and last sections. Restore the last section on return. Use the Minimized app bar mode. The general guide recommends up to five sections. The separate guide for independent panels recommends up to four. |
| Pivot, Phone 8 Silverlight | Use up to four views with one- or two-word headers and wraparound navigation. A view can contain a vertical list with rows that open items. Move independent editing tasks to another page. |
| Phone Hub, Phone 8.1 Store | Use portrait orientation and up to five sections. Enable wraparound with three or more sections. |
| Pivot, Phone 8.1 Store | Use short headers and wraparound navigation. The combined guide recommends at most four or five views. Keep an empty view if data can appear later. |

[Panorama for Phone 8](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202912(v=vs.105)) · [Pivot for Phone 8](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202919(v=vs.105)) · [Model of independent panels](windows-phone-archive.md#structure-and-navigation) · [Phone 8.1 manual, pp. 131–135 and 161–164](sources.md#2014-pdf-page-map)

On Phone 8, Frame recorded individual page visits. Hardware Back closed temporary screens. Switching Pivot panels or paging through items kept the user on the same page. On Windows 10 Mobile, an unhandled Back request could reach the shell and exit the app. In the library contract, the adapter receives Back. The top overlay or Frame reports whether it handled the request. Pass unhandled requests to the host. [Phone 8 navigation and gestures](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202911(v=vs.105)) · [SystemNavigationManager](https://learn.microsoft.com/en-us/uwp/api/windows.ui.core.systemnavigationmanager)

### Title, geometry and navigation

The Phone 7 and 8 **PivotHeader** sheets show two variants. The interactive variant has an app title and a horizontal row of section headers. The static variant has a page title. Use a standard heading for a static title. Pivot handles selection, arrow keys, and swipes across sections. [Phone 7 templates, sheet 16](windows-phone-archive.md#windows-phone-7-package-contents) · [Phone 8 PivotHeader](https://github.com/ghuntley/ux-design-for-windows-phone/blob/9f951a29e44013b8cb8208d6e063b94656af7723/ms%20windows%20phone%20templates/Design%20Templates%20for%20Windows%20Phone%208/PDF/PivotHeader_PSD.pdf)

In the **Panorama** sheet, the title spans a wide canvas. The edges of adjacent sections remain visible. Links in a section open routes through Frame. The Phone 8 template shows portrait orientation and wraparound navigation. A link can open a separate Pivot page. [Panorama](https://github.com/ghuntley/ux-design-for-windows-phone/blob/9f951a29e44013b8cb8208d6e063b94656af7723/ms%20windows%20phone%20templates/Design%20Templates%20for%20Windows%20Phone%208/PDF/Panorama_PSD.pdf)

These values come from SDK design dictionaries and built-in templates. Sizes and margins use XAML units. The four margin values specify the left, top, right, and bottom edges in that order. `CharacterSpacing` uses thousandths of an em. [SDK sources](sources.md#extracted-windows-phone-sdk-80-resources)

| Element | SDK keys and values |
| --- | --- |
| Pivot app title | All three profiles use a margin of `24,17,0,-7`. In 8.0, `PivotTitleStyle` uses Segoe WP Semibold at 22.667. |
| Pivot section headers | All three profiles use Segoe WP Semilight at 72 and a button margin of `21,0,1,0`. The selected header has an opacity of 1. Adjacent headers use 0.4 in 7.0 and 7.1. In 8.0 they use 0.4 in Dark and 0.23144 in Light. |
| Pivot content area | All three profiles use a margin of `12,28,12,0`. The 8.0 template defines the `Right`, `Left`, and `Center` states. |
| Panorama title | Versions 7.0 and 7.1 use Segoe WP Light at 187 with a margin of `10,-76,0,9`. Version 8.0 uses size 170, margin `10,-34,0,0`, and `CharacterSpacing` of −35. The title, background, and items occupy separate layers. |
| Panorama section header | Versions 7.0 and 7.1 use Segoe WP Semilight at 72 with a margin of `10,-2,0,26`. Version 8.0 uses size 66, margin `12,-2,0,38`, and `CharacterSpacing` of −35. The section grid has its own margin of `12,0,0,0` in all three profiles. |
| LongListSelector group header | `LongListSelectorGroupHeaderStyle` uses Semilight at 29.333 in the system accent color. |
| Group header letter tile | `LongListSelectorGroupHeaderLetterTileStyle` uses Semilight at 42.667 in the primary text color. |
| JumpList text and letters | `JumpListStringFontSize` is 26.667, `JumpListAlphabetFontSize` is 48, and `JumpListAlphabetSmallFontSize` is 37.333. |
| LongListSelector 8.0 scroll bar | The vertical scroll bar has a margin of `4,0,4,0`. Opacity is 1 in the `Scrolling` state and 0 at rest. The transition takes 0.5 s. |

The visible layers of `PivotHeader_PSD.psd` for Phone 7 and 8 show the app title in Segoe WP Semibold at 22.667. Section headers and the static title use Segoe WP Semilight at 72 with −10 tracking. The Phone 7 sheet shows the active header in white and adjacent headers in 40% white on black. A hidden layer in the Phone 7 sheet marks a 92 px touch target height and a 12 px horizontal margin. These measurements apply to the examples on the sheets. [Phone 7 template](windows-phone-archive.md#windows-phone-7-package-contents) · [Phone 8 template](windows-phone-archive.md#windows-phone-8-package-contents)

| Event | State owner | Result |
| --- | --- | --- |
| A horizontal surface captures the gesture | Gesture recognizer and Panorama or Pivot | The canvas follows the finger. Cancellation restores the active section. A completed switch selects the new section once. |
| The user selects a Pivot header | Pivot and the selected view | Pivot changes the active key. The view restores its own content and scroll position. The page route stays the same. |
| The user opens a record or link | Frame and the source page | Frame opens the destination. The source page keeps the section and record keys for the return trip. |
| The user invokes a NavigationView item | Navigation host | The host chooses the route and history policy. After Back or external activation, it selects the item for the current route. |

Microsoft’s example replaces Pivot with a top NavigationView. It uses Frame with history entries disabled and the recommended transition. Use this pattern for peer destinations when Back should retrace the task. [Pivot in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pivot)

In WinUI, invoking the current item again raises `ItemInvoked`. A programmatic selection change raises `SelectionChanged`. Invoking a different item raises both events. Use one event to request navigation and the other to update the view. Avoid a new history entry for the current route unless you explicitly define that action. Forward `BackRequested` to the router. Enable Back when the current context can handle it. [NavigationView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/navigationview)

### Document tabs with TabView

In WinUI, focus enters the tab strip on the active tab. Arrow keys move focus. Space or Enter activates the focused tab. Ctrl+Tab and Ctrl+Shift+Tab cycle forward and backward. The close button and Ctrl+F4 raise `TabCloseRequested`. The app decides when to remove the tab. [Tab view](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/tab-view) · [TabCloseRequested](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.tabview.tabcloserequested)

Windows App SDK 1.6 and later support `CanTearOutTabs`. At the start of a drag, `TabTearOutWindowRequested` lets the app create a window. Then `TabTearOutRequested` passes the tab to that window. For an existing window, the receiving TabView checks the tab in `ExternalTornOutTabsDropping` and inserts it at the specified position in `ExternalTornOutTabsDropped`. Insertion can occur while the user still holds the tab over the strip. [Tab tear-out](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/tab-view#tab-tear-out) · [CanTearOutTabs](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.tabview.cantearouttabs)

In the library contract, the window owns tab order and the active tab key. The document session owns the address, draft, focus, and Frame history. Transfer the existing session to the receiving window. When a user requests a close, check the draft for that tab. Closing a background tab preserves the active tab’s focus and history. [Close and transfer document tabs](flows.md#40-close-and-transfer-document-tabs)

## Commands, overlays, and status

| Component | When and how to use it |
| --- | --- |
| **Application Bar** (Phone 7–8 Silverlight) | Show up to four primary icon buttons. The ellipsis reveals labels and secondary commands. The prerelease Phone 7 guide lists up to five menu items. Selection, a tap outside, the ellipsis, or hardware Back closes the bar. The Silverlight SDK supports Default and Minimized modes. |
| **CommandBar** (WinUI) | Group page, selection, or app commands with `AppBarButton`, `AppBarToggleButton`, and separators. Primary commands adapt to the available space. Secondary commands appear in the overflow menu. |
| **Context menu / CommandBarFlyout** | Offer the same actions for the target under the pointer or in focus. Support press and hold, secondary click, the context menu key, and a visible trigger. |
| **Flyout / Popup / TeachingTip** | Show a short list of choices, extra information, or a hint near the trigger. Flyout defines how it closes. For a low-level Popup, specify focus, dismissal, and placement. |
| **ContentDialog / MessageDialog** | Request a decision before the task can continue. Label actions with clear verbs. Keep the underlying task visible. |
| **Progress Bar / Ring** | Show determinate progress for a known fraction of work and indeterminate progress for an unknown duration. Place the indicator near the work it represents. |
| **Status Bar / System Tray** | This was a system surface on Phone. The Phone 8.1 guide recommended its progress indicator for background Hub updates. |
| **InfoBar / inline status / InfoBadge** | Show field errors next to the field. Use InfoBar for a visible page warning and InfoBadge for a count on the relevant destination. |
| **Tooltip** | Explain a control on focus or hover. Keep essential text and commands visible without the tooltip. |

[Application Bar, pp. 30-37](sources.md#windows-phone-7-and-71) · [Silverlight API](sources.md#windows-phone-8-and-windows-8) · [CommandBar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/command-bar) · [Contemporary overlays and status](sources.md#winui-control-reference-links)

### Library contract for commands

Define each command once. Give it an identifier, label, icon, availability condition, and operation on a target. Share that definition across the bar, overflow menu, context menu, button, and keyboard shortcut. Update availability when the selection or route changes. Capture the target on invocation and check it again before changing data.

When an overlay opens, save the trigger and previous focus position. On close, return focus to the trigger. If it has disappeared, focus a stable element in the source area.

To confirm a destructive command, close the menu and open a modal dialog. On cancellation, keep the data and selection intact. While the operation is `pending`, prevent duplicate requests. Show the result where the user started the action.

In the Windows 8.1 guide, a Flyout opens next to its trigger. A switch applies its value immediately and leaves the Flyout open. A confirmation command such as Save applies a draft and closes the Flyout. A tap outside or Escape dismisses it without running the confirmation command. [Guidelines for flyouts](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465341.aspx)

In WinUI, an open Flyout takes focus. A click outside usually dismisses it and consumes the click. `OverlayInputPassThroughElement` can pass that click to a specified element, such as a nearby menu button. In the library contract, define dismissal and activation of the underlying element separately. Use the result of a confirmation dialog to decide whether to proceed. [Flyout](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/flyouts) · [ContentDialog](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs)

### Keyboard commands

In WinUI, a button, menu item, and keyboard shortcut can share a command. `CanExecute` sets availability across all three. Use `ScopeOwner` to limit a shortcut to an area such as the list that owns a context menu. Alt shows access key labels in the current menu or view. [Commanding in Windows apps](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/commanding) · [Keyboard accelerators](https://learn.microsoft.com/en-us/windows/apps/develop/input/keyboard-accelerators) · [Access keys](https://learn.microsoft.com/en-us/windows/apps/develop/input/access-keys)

Pass the same context to the command from a shortcut or button. Determine the context from focus, the active document, and the top overlay. The command owner sets the scope. Moving the button to the overflow menu keeps that scope. [Command context changes](flows.md#34-keyboard-commands-and-scope)

### Application Bar in Phone 8 Silverlight

In portrait, the Phone 8 bar sat at the bottom. In landscape, it became a vertical bar at the Default size even in Minimized mode. The standard strip measured 72 px in Phone units. The ellipsis revealed primary labels and a flat list of secondary commands if the menu was enabled. The guide recommended up to five menu items to avoid scrolling. [App bar for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff431813(v=vs.105))

| Silverlight option | Effect |
| --- | --- |
| Mode Default or Minimized | Sets the size on page entry and after the bar collapses. Minimized suits Panorama. |
| IsMenuEnabled | Controls whether the expanded bar shows secondary commands. |
| Opacity less than 1 | The bar overlays the content. The page keeps its full content area. |
| Opacity 1 | The page reserves space for the closed bar. This reduces the content area. |

In the library contract, placement determines the scrollable area and styling determines transparency. The WP8 profile connects these settings as shown above. When the bar overlaps the page, allow enough space at the edge to scroll to the last row and restore focus. [App bar layout properties](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff431813(v=vs.105))

In the Phone 8 `AppBarAppMenu_PSD.psd` template, the text layers of the expanded bar show icon labels in Segoe WP Semibold at 13.333 and secondary commands in Segoe WP Semilight at 32. Both use −10 tracking. [Phone 8 screen templates](windows-phone-archive.md#windows-phone-8-package-contents)

#### Use the WP8 profile

Set `profile="wp8"` on `metro-command-bar`. Put the bar in the `commands` slot of `metro-page` to apply the page layout rules. Set the page height to the available screen area to keep the bar at the edge while the page body scrolls.

```html
<metro-page label="Document" style="height: 100dvh">
  <p>Document content</p>
  <metro-command-bar slot="commands" profile="wp8" mode="minimized" opacity="0.5">
    <metro-app-bar-button command-id="save" label="Save" icon-name="save"></metro-app-bar-button>
    <metro-app-bar-button command-id="export" label="Export" placement="secondary"></metro-app-bar-button>
  </metro-command-bar>
</metro-page>
```

- Use `mode="default"` for a 72 CSS pixel strip in portrait. Use `mode="minimized"` for a 30 CSS pixel strip that shows only the ellipsis when closed. Set `orientation="vertical"` when the app switches to landscape. The rail moves to the inline-end edge and is 72 CSS pixels wide in either mode. Set `orientation="horizontal"` when the app returns to portrait.
- Supply primary commands through `commands` or direct child `metro-app-bar-button` and `metro-app-bar-toggle-button` elements. The bar uses the first four primary commands with an `iconName` or `icon`, in the order supplied (array, then child elements). It ignores `priority`, `fixed-overflow`, separators, and other primary commands. It does not move primary commands into the menu.
- Set `placement="secondary"` on commands that must appear as text in the menu. The ellipsis shows the primary labels and the secondary commands. Set `hide-secondary` to show the labels without the secondary commands.
- Set `opacity` from 0 to 1. The default is 1. At 1, the page reserves the closed strip. Any part of the open bar that extends beyond the strip covers the content without resizing it. At values below 1, the entire bar overlays the page. Opacity changes only the closed background, not the icons or text. The open bar uses an opaque background without changing the reserved space.

Omit `profile` to use the standard CommandBar with adaptive overflow.

### AppBar in Phone 8.1 WinJS

On Phone, a closed WinJS AppBar showed an ellipsis in `minimal` mode and up to four buttons in `compact` mode. Tapping or dragging the ellipsis revealed labels and secondary commands. The `global` group supplied primary commands and `selection` supplied menu items. Desktop WinJS placed the groups at opposite ends of the bar. When the phone rotated, the bar stayed at the device’s physical bottom edge. The text and icons rotated. [WinJS on Windows Phone 8.1](https://blogs.windows.com/windowsdeveloper/2014/04/18/winjs-on-windows-phone-8-1/)

### Command placement in Windows 8.1 Store apps

The desktop guidelines used the top bar for navigation and the bottom bar for page or selection commands. Keep essential actions next to the content. Place selection commands on the left of the bottom bar and the command to create an item on the right. Preserve the order of persistent commands when a contextual group appears. The bar can stay open in sticky mode while a selection exists. Keep the horizontal scroll bar below the content accessible. [Navigation patterns](https://web.archive.org/web/20140417010223id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh761500.aspx) · [Command patterns](https://web.archive.org/web/20140423174004id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/hh761499.aspx) · [App bars](https://web.archive.org/web/20140413025236/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465302.aspx)

### Move commands when the width changes

The Phone Application Bar required the app to assign buttons and menu items in advance. WinUI CommandBar distinguishes primary and secondary commands. Dynamic overflow moves primary commands into the menu as space runs out. The app can set priorities or disable dynamic overflow. [Application Bar in the Silverlight SDK](sources.md#windows-phone-8-and-windows-8) · [CommandBar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/command-bar)

| Event | Library contract for adaptive overflow |
| --- | --- |
| Width decreases | Keep higher-priority commands on the bar. Move the others into the menu. |
| Width increases | Return commands to the bar as space permits. Keep each command’s identifier, availability, and toggle state. |
| The focused command moves | Keep focus on the command if it stays visible in the open menu. If the menu is closed, focus the ellipsis or the nearest available command. |
| The selection clears | Update the commands. Close the menu if it no longer applies. Return focus to the active area. |

### System status bar

The Phone 7 `StatusBar_PSD.psd` sheet marks a 32 px bar, 32 × 27 px icon assets, and a 72 × 32 px touch target for the clock. From left to right, the WVGA example shows signal, mobile data, call forwarding, roaming, Wi-Fi, Bluetooth, call, input, power, and clock slots. The Phone 8 sheet keeps this layout. Its clock text layer uses Segoe WP Semibold at about 20. In the library, the host supplies status data and controls visibility. [Phone 7 templates, sheet 24](windows-phone-archive.md#windows-phone-7-package-contents) · [Phone 8 templates](windows-phone-archive.md#windows-phone-8-package-contents)

### Dialogs, notifications, and reminders in screen templates

These measurements come from visible layers in the original WVGA templates. A title that wraps or an additional field increases the dialog height. [Phone 7 templates](windows-phone-archive.md#windows-phone-7-package-contents) · [Phone 8 templates](windows-phone-archive.md#windows-phone-8-package-contents)

| Element | Example dimensions and typography |
| --- | --- |
| `DialogBox_PSD` | A single-line title and short message fit a 480 × 252 px background. The title uses Segoe WP Semibold at 32. The message uses Regular at 22.667. Button labels use Semibold at 25.333 on Phone 7 and 22.667 on Phone 8. |
| `Reminders_PSD` | The example with a wrapped title measures 480 × 340 px. Title and body text use the same fonts and sizes as the dialog. Snooze and Dismiss labels use 25.333 on Phone 7 and 22.667 on Phone 8. |
| `ToastNotification_PSD` | The Phone 7 SMS example and the Phone 8 example without an icon use a 480 × 64 px background. The message uses Segoe WP at 20. The Phone 7 SMS icon measures 20 × 20 px. |

## Collections and direct manipulation

| Component | Contract |
| --- | --- |
| **ListBox / ListView / GridView** | Show items in a list or grid. Choose a read-only view, activation, single selection, or multiple selection. Handle activation and selection separately. Let a button inside a row handle its own events. |
| **LongListSelector** (Phone 8) | Display a virtualized collection with a header, footer, and optional groups. Use the group list to jump through long collections. |
| **SemanticZoom** (Windows Store / WinUI) | Switch between a detailed collection and a group overview. Use the group key to return to the right position. Optical zoom changes only the scale. |
| **ItemsView / ItemsRepeater** (WinUI) | ItemsView provides selection and interaction. ItemsRepeater creates elements from a template. Supply scrolling, selection, and focus navigation as needed. |
| **TreeView / Expander / AnnotatedScrollBar** (WinUI) | TreeView tracks expanded nodes. Expander reveals local content. AnnotatedScrollBar jumps to markers. Keep identifiers stable across data updates. |
| **FlipView / PipsPager** | Show one item at a time or indicate the current page in a set. An image can have its own optical zoom mode. |
| **ScrollViewer / ScrollView** | Scroll or pan along the configured axes. Save the visible item’s key and its offset in the viewport. |
| **SwipeControl / RefreshContainer** (WinUI) | Swipe to reveal or run a command. Pull to refresh the collection and show its update status. Offer the same actions through a button or menu. |

[LongListSelector SDK](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj208486(v=vs.105)) · [ListView and GridView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/listview-and-gridview) · [Semantic Zoom](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/semantic-zoom) · [WinUI Collections](sources.md#winui-control-reference-links)

### Collection interaction models in Windows 8.1

The Windows 8.1 Store guide distinguished four interaction models. WinJS used `ListView` layouts for both lists and grids. XAML used separate controls. [Guidelines for list and grid view controls](https://web.archive.org/web/20140413013343/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465465.aspx)

| Model | Touch and selection | Result |
| --- | --- | --- |
| Catalog | A tap opened an item. A cross-slide could add it to the selection. WinJS used `invokeOnly` and `swipeBehavior: select`. | The detail page received the item. The command bar received the selection. |
| List and details | A tap selected a row and updated the details. WinJS used `directSelect`. Single selection disabled cross-slide selection. | The details pane read the selected key. |
| Picker | A tap or cross-slide changed the selection. | The picker returned the selected items to the caller. |
| Static content | Rows supported reading only. Activation and selection were disabled. | The container displayed data without opening an item page. |

For narrow windows and portrait layouts, the guide recommended replacing a horizontal WinJS grid with a vertical list. For a long grouped collection, show the groups first. Open the selected group as a list and provide a clear way back. The WinJS pattern saved `indexOfFirstVisible` before a resize. In the library, use a stable key to find the same record after a change in order. [List and details on narrow and wide screens](flows.md#7-list-and-details-on-narrow-and-wide-screens) · [Keep focus after a refresh](flows.md#30-refresh-a-collection-and-keep-focus)

The 8.1 ScrollViewer guide describes a viewport with scroll bars on one or both axes as the content requires. Use the built-in scrolling of a list, field, or Hub. Wrap one content area in a standalone ScrollViewer. That area can contain a panel with several children. Scroll long text vertically. A full-size image with zoom may need both axes. [Guidelines for scroll bars](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn439342.aspx) · [Gesture conflicts](flows.md#10-swipe-scroll-and-axis-conflicts)

### Quick group navigation

Phone 8 Quick Jump displayed letters, group names, or dates over a long list. Selecting a group returned the user to that group in the list. In the library, build the overview from the current groups. Pass a stable group key so a virtualized list can find the destination. [QuickJumpGrid in Phone 8 screen templates](windows-phone-archive.md#windows-phone-8-package-contents) · [LongListSelector SDK](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj208486(v=vs.105))

Phone 8 Silverlight LongListSelector supported virtualized list and grid layouts. JumpList had its own layout, so a photo grid could show group names in a list. Phone 8.1 XAML kept the tap on a group header to open the SemanticZoom overview. Microsoft’s Windows 8.1 desktop example used a pinch gesture. Enable overview entries for groups in the current data. [Windows Phone 8 XAML LongListSelector](https://blogs.windows.com/windowsdeveloper/2013/05/23/windows-phone-8-xaml-longlistselector/) · [SemanticZoom in universal apps for 8.1](https://blogs.windows.com/windowsdeveloper/2014/07/22/tips-and-tricks-for-using-xaml-controls-in-your-universal-windows-apps/)

The SemanticZoom guide recommends one data set and the same scroll axis for both views. Group by category, initial, date, or page. Limit the overview to three screens for quick navigation. On Phone 8.1, tapping a header opened the overview. Selecting a key brought the corresponding group into view in the detailed list. [Guidelines for semantic zoom](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465319.aspx)

### Gestures to change the contents of the collection

| Action | WinUI behavior | Library contract |
| --- | --- | --- |
| Swipe in Reveal mode | Row commands stay visible after release. Select a command to run it. Swipe back, tap outside, or scroll the row out of view to close them. | Keep the row key while the commands are visible. Check it again before execution. Clear the visual state on close. |
| Swipe in Execute mode | Release past the threshold to run the command. Move back inside the threshold before release to close the row. | Use color and a label to show when the command is ready. Offer the same action for the row through a button or context menu. |
| Pull at the edge of ScrollViewer | The indicator follows the drag up to the threshold. It then waits for release to request a refresh. It stays visible until the app finishes. | Use one refresh operation for the button and gesture. End it on success, error, or cancellation. Keep existing content accessible. |
| Pull in the middle of ScrollViewer | The indicator can enter Peeking mode without starting a refresh. | Let the collection scroll. Provide a separate refresh command. |

[Swipe](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/swipe) · [Pull-to-refresh](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pull-to-refresh)

### Cross-slide and item selection

The Windows 8.1 Store guide describes a cross-slide perpendicular to a collection’s single scroll axis. Release just past the first threshold to toggle selection. Continue past the next threshold to start a drag. A tap can still open the item. The historical guide sets the first threshold at 2.7 mm and limits selection to an angular range along the gesture direction. Set thresholds for the input profile. [Guidelines for cross-slide, pp. 394–400](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=394) · [Microsoft Learn documentation](https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-cross-slide)

Pass the selected keys to the command bar. For selection across sections, show all marked items together and keep the selection after the command runs. Give each queue entry its own key and position. Adding the same catalog item again creates another queue entry. Define separate removal rules and feedback for the selection and the queue. [Select items across sections and add them to a queue](flows.md#28-select-items-across-sections-and-add-them-to-a-queue)

### Drag and reorder

The drag source supplies keys, data, and allowed operations. The target indicates which operation it accepts and shows the insertion point. Within one collection, reorder the existing keys. Across collections, remove the source item only after the target confirms Move. On cancellation, close the preview and keep the original order. Windows 8.1 animations showed the item lifting, a gap opening, and the other items settling into place. [Drag and drop](https://learn.microsoft.com/en-us/windows/apps/develop/data/drag-and-drop) · [Drag animations, pp. 14–15](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=14)

Built-in reordering in WinUI `ListViewBase` requires `CanReorderItems` and `AllowDrop`. Disabling `IsSwipeEnabled` prevents touch drag and drop. Built-in reordering excludes grouped layouts and panels that use `VariableSizedWrapGrid`. In the library contract for grouped views, pass the target group key and a neighboring item to the reorder command. Use the same command for the menu and keyboard. [ListViewBase.CanReorderItems](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.listviewbase.canreorderitems?view=windows-app-sdk-1.8) · [Drag and reorder](flows.md#29-drag-and-reorder)

## Input, forms, presentation and layout

See the SDK 7.0, 7.1, and 8.0 measurements and states for buttons, fields, selectors, lists, scrolling, and progress. [Silverlight visual specifications](silverlight-controls.md)

| Family | Controls | State and interaction |
| --- | --- | --- |
| Actions and links | Button, Hyperlink, DropDownButton, SplitButton, ToggleButton | Use a button for a command and a link for a destination. SplitButton separates the primary action from additional commands. Distinguish focused, pressed, and disabled states. |
| Selection | CheckBox, RadioButton/RadioButtons, ToggleSwitch, ComboBox, ListBox | Use a check box for an independent choice, a radio group for one of several options, and a switch for a binary state. Track the selected key in a drop-down list. For immediate changes, show the actual state and save result. |
| Numbers and ratings | Slider, NumberBox, RatingControl | Set the range, step, and accessible name. Preview changes during a drag and commit the value once. In NumberBox, keep the editable text separate from the parsed value. |
| Text | TextBox, PasswordBox, RichEditBox, AutoSuggestBox | Track text, selection, focus, input method editor (IME) composition, and confirmation. Show suggestions for the current query. Dismiss them independently of the page. |
| Date, time, and color | DatePicker, TimePicker, CalendarDatePicker, CalendarView, ColorPicker | Set limits, locale format, and initial value. If the user must confirm, keep the draft separate from the saved value. |
| Typography | TextBlock, RichTextBlock, Label, Hyperlink | Specify the text role, overflow behavior, locale, and accessible name. Associate each label with its field. |
| Media and avatars | Image, ImageBrush, MediaElement/MediaPlayerElement, PersonPicture, icons, AnimatedIcon, shapes, InkPresenter/InkCanvas, MultiScaleImage | Load images independently. Describe meaningful images. Track playback and buffering separately. Give pen input and optical zoom their own interaction areas. |
| Layout and content | Grid, StackPanel, Canvas, Border, ContentControl, ContentPresenter, SplitView, TwoPaneView | Measure the available width, allocate space, and position children. Let the appropriate container manage focus and route changes. |
| System and newer controls | Maps, WebView, system file picker, TitleBar, experimental TableView, Chart, and Inking | Maps, documents, and web content can handle their own input. Use a host adapter for the system picker and window controls. Check the catalog for experimental features. |

The Windows Phone 7 CTP guide specified ListBox for lists. Developers had to apply Metro styling separately to ToggleSwitch, ListBox, ListViewItem, and TextBlock. [CTP controls and styling, pp. 29–31](https://web.archive.org/web/20100326152152id_/http://download.microsoft.com/download/D/8/6/D869941E-455D-4882-A6B8-0DBCAA6AF2D4/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20Series.pdf#page=33)

[Windows Phone 7 guide, pp. 136–188](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=69) · [Windows 8.1 guide, pp. 87–214 and 299–354](sources.md#2014-pdf-page-map) · [WinUI catalog](sources.md#winui-control-reference-links)

### Field and group labels

A label names a field or group. Use a short noun or noun phrase. Put instructions in separate text. The 8.1 MSDN guide uses `Header` for a built-in XAML label. For a field without `Header` or for a group, it shows `TextBlock`. HTML uses `label`. Associate the visible label with the field in the accessibility tree. Provide hints and errors as the field description. [MSDN guidance on labels](https://web.archive.org/web/20140408235720/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn439336.aspx) · [Labels in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/labels)

### Choose a control to edit a setting

The 8.1 guide recommends ToggleSwitch for an immediate binary change. Use CheckBox if the choice can wait for form confirmation. Use Slider for relative adjustments with a preview and a numeric field for precise input. If the page scrolls along one axis, place the slider along the other. On a discrete scale, choose a step that reaches the upper bound. Add labels and tick marks to identify positions. [ToggleSwitch](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465475.aspx) · [Slider](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465473.aspx) · [Text input](https://web.archive.org/web/20140411233715/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh750315.aspx)

### On-screen keyboard and forms

The Windows Phone and Windows Store guide describes password fields that mask typed characters. Phone briefly showed the last character before masking it. An explicit reveal command lets users check a long password. The guide recommends one field for sign-in and allows a separate confirmation field for registration. [Guidelines for password boxes](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596103.aspx)

The Windows Phone 7 guide used `InputScope` to match the keyboard layout to the field’s purpose. It also covered keyboards that obscure the bottom of the screen and landscape devices with hardware keyboards. In Windows, the input scope hints at the touch keyboard layout. Keep validation rules in the form model. [User input considerations for Phone 7](https://web.archive.org/web/20101213163400id_/http://msdn.microsoft.com:80/en-us/library/gg490770.aspx) · [Input scope in Windows](https://learn.microsoft.com/en-us/windows/apps/develop/input/use-input-scope-to-change-the-touch-keyboard)

Use the visible area the host reports. Scroll the active field and its validation message into view. If the platform has already scrolled or resized the viewport, avoid applying the adjustment twice. Keep the primary command accessible within that area. Expose the correct control type and role as focus moves between the field, its menu, and adjacent controls. [Touch keyboard in Windows](https://learn.microsoft.com/en-us/windows/apps/develop/input/respond-to-the-presence-of-the-touch-keyboard) · [Forms and the on-screen keyboard](flows.md#32-forms-and-the-on-screen-keyboard)

### Text selection and clipboard

The Windows 8.1 guide describes a context menu for selected text and the insertion point. Touch users adjust the selection with handles. Keyboard and mouse users can perform the same operations. Keep the standard control commands to preserve familiar editing behavior. [Clipboard commands, p. 300](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=300) · [Select text and images, p. 415](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=415)

The editor owns the selection range and edit history. Enable Cut and Paste in editable areas and Copy for permitted selections. Before pasting, check the format and confirm that the target is still valid. Standard WinUI XAML controls can manage the clipboard. For a custom control, pass formatted data through `DataPackage`. Update command availability when clipboard contents change. [Copy and paste in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/communication/copy-and-paste) · [Select, paste, and undo](flows.md#36-select-paste-and-undo-in-the-editor)

### Pen and ink annotations

Windows 8.1 supported the pen as a precision pointer and a drawing tool. In the experimental WinUI 3 controls, `InkCanvas` provides the drawing surface. `InkPresenter` handles input and displays strokes. `InkStrokeContainer` stores them. `InkToolbar` changes the tool and its settings. `InputDeviceTypes` specifies which devices can draw on the surface. [Input and feedback patterns](https://web.archive.org/web/20140501004253id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn456349.aspx) · [Inking controls for WinUI apps](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/ink-controls)

Store completed strokes with the document. Map the canvas’s normalized coordinates to the page. The canvas captures the pointer and holds the current stroke until release or loss of capture. Tool changes apply to the next stroke. The viewport handles scrolling and zoom. For annotations that convey information, include a text equivalent in the annotation list. [Ink annotations and input changes](flows.md#37-ink-annotations-and-input-changes)

### Media player and playback commands

Windows Phone 8.1 allowed one MediaElement instance. Microsoft’s Windows 8.1 notes describe built-in playback controls and background audio settings through the audio category and manifest declaration. In the library contract, connect the list row, compact bar, and full-screen view to one playback session. Keep the source, position, and buffer state when the view changes. Ask the host whether background playback is available. [MediaElement notes for earlier versions](https://learn.microsoft.com/en-us/uwp/api/windows.ui.xaml.controls.mediaelement?view=winrt-26100#notes-for-previous-versions) · [Shared player scenario](flows.md#27-shell-activation-and-a-shared-player)

The Windows Store guide shows built-in controls over the video. For custom controls, show the bar when the video opens or the user interacts with it. Hide the bar after interaction ends. Show Play or Pause to indicate the next available action. In the library, keep control visibility independent of playback state. [Guidelines for developing audio-aware apps](https://web.archive.org/web/20140408235720/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh452724.aspx)

### Map preview and interactive map

MSDN recommends a large interactive map to reduce the number of gestures needed to navigate. Use a compact static preview in Hub or Pivot. Let the preview button open a map page where the map handles panning, zoom, and point selection. If the user opens details, the first Back returns to the map. The next Back restores the overview section. [Map guidelines](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596102.aspx) · [Phone Hub guidelines](https://web.archive.org/web/20140408233046id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596112.aspx) · [Open a map and return to a selected location](flows.md#26-open-a-map-and-return-to-a-selected-location)

### Embedded WebView

The Phone 8.1 guide recommends WebView for formatted content with links that work inside the view. Match the app’s typography, colors, and navigation. The guide specifies a minimum text size of 15 points on Windows Phone. Size input fields so users can type without zooming in. [WebView guidelines](https://web.archive.org/web/20140408235721id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596106.aspx)

Keep the initial document address on the page. Decide whether Back uses WebView history. For a document viewer, enable local history and use Back to open earlier documents. Pass Back to Frame when the history runs out. For an embedded block of markup, let the page handle Back directly. Show load errors in WebView and offer a retry. Ask the host to open the system browser. [Handle Back](flows.md#3-back-closes-the-current-context)

### Accessible actions and state

Preserve the accessible name and core actions when you customize a template. Expose a composite control’s state and commands through the platform accessibility API. In WinUI, an `AutomationPeer` reports property and structure changes. Route keyboard, touch, and assistive technology input to the same command and target ID. [UI Automation patterns](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/control-patterns-and-interfaces) · [AutomationPeer in WinUI](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/custom-automation-peers)

| Component | Action and state | UI Automation pattern |
| --- | --- | --- |
| Button, link | Run a command or open a destination. Check whether the target is available. | `Invoke` |
| CheckBox, ToggleSwitch | Read or toggle the current state. A group check box can report a mixed selection. | `Toggle` |
| List, option group | Read the current selection from the container. Select individual items by key. | `Selection`, `SelectionItem` |
| Expander, tree branch | Expand or collapse content and read its current state. | `ExpandCollapse` |
| Value field, Slider | Read or change a value. Expose the limits and step for a numeric range. | `Value`, `RangeValue` |

Use the same selection to update the row, command bar, and accessible state. When the collection changes, restore focus by key and announce the result in a separate status area. [Refresh a collection and keep focus](flows.md#30-refresh-a-collection-and-keep-focus)

### Visual states and WinUI templates

A `VisualStateGroup` holds mutually exclusive states for one aspect of a control. For example, `CommonStates` can include Normal, PointerOver, Pressed, and Disabled. Focus, expansion, and selection can occur together. Give each its own group. Set properties with `VisualState.Setters` or animate them with a `Storyboard`. The template removes these changes when the control leaves the state. [VisualStateGroup](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.visualstategroup) · [Control templates](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-control-templates)

Set `VisualStateManager.VisualStateGroups` on the root element inside the `ControlTemplate`. Use `TemplateBinding` for control properties such as padding or the border brush. Pass the state name to `GoToState`. Define the transition with `VisualTransition`. Keep the state names the control expects when you customize its template. [Control templates](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-control-templates) · [VisualStateManager](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.visualstatemanager) · [VisualTransition](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.visualtransition)

In the library contract, the model supplies selection, the control supplies focus, and the command supplies availability. Update selection marks, focus outlines, layout, and progress indicators independently. Run the command when the user confirms the action. The visual state can change immediately or with animation. [Group selection and visual states](flows.md#39-group-checkbox-and-visual-states)

### Selection, commands, and progress in Phone 8.1

The Windows Runtime guides use a button for an action and a link for a destination. ListBox shows available and selected options. Check boxes support independent choices that the user can apply with the form. Derive a group’s mixed state from its children. RadioButton selects one option in a group. Selecting it again keeps it selected. [Buttons](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh465470.aspx) · [Links](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh700379.aspx) · [List boxes](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn439344.aspx) · [Check boxes](https://web.archive.org/web/20140413013344id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh700393.aspx) · [Radio buttons](https://web.archive.org/web/20140408235721id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh700395.aspx)

Show a percentage when the total work is known. While connecting to a server, start with indeterminate progress if the size is unknown. Switch to determinate progress when the size arrives. Keep the indicator in the same position and at the same size. Show progress for one item next to that item. For related operations, keep the shared indicator until the last operation finishes. [Progress controls](https://web.archive.org/web/20140408235723id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh465469.aspx)

## Windows Phone Toolkit extensions

See the WP7 and WP8 template measurements, margins, brushes, states, and transitions in the [Windows Phone Toolkit visual specifications](toolkit-visual-specs.md).

Windows Phone Toolkit extended the Silverlight SDK. The table describes the WP7 and WP8 projects, their source code, and the August 2013 release demos. [Microsoft release and catalog](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/README.md)

| Extension | Role in the Toolkit and related design guidance |
| --- | --- |
| AutoCompleteBox and PhoneTextBox | AutoCompleteBox connected editable text, suggestions, and confirmation. PhoneTextBox provided a phone-style text field. |
| SpeechTextBox | WP8 added a button that started system speech recognition. Success raised `SpeechRecognized`. The field inserted the recognized text if the handler permitted it. [SpeechTextBox source](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/SpeechTextBox/SpeechTextBox.cs) |
| ListPicker, DatePicker, TimePicker, RecurringDaysPicker, and DateTimeConverters | Pickers displayed the selected item, date, time, or recurring days. The locale determined the order and format of values. [ListPicker demo](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/PhoneToolkitSample/Samples/ListPickerSample.xaml) |
| ContextMenu and CustomMessageBox | ContextMenu offered actions for an item. CustomMessageBox requested a modal decision. Each had its own placement, focus, and return rules. |
| LongListSelector, LongListMultiSelector, and MultiselectList | WP7 included its own `LongListSelector`. WP8 added `LongListMultiSelector`. Both projects included the earlier `MultiselectList`. In the library, use stable keys to preserve selection across virtualization. [WP7 project](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP7/Microsoft.Phone.Controls.Toolkit.WP7.csproj) · [WP8 project](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Microsoft.Phone.Controls.Toolkit.WP8.csproj) |
| HubTile | HubTile displayed a tile inside the app. In the demo, Pivot used `HubTileService` to pause tile groups on adjacent tabs and resume the active group. The shell handled pinning to Start. [HubTile demo](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/PhoneToolkitSample/Samples/HubTileSample.xaml.cs) |
| LockablePivot | In this experimental WP7 extension, `IsLocked` kept the current tab and hid adjacent items and headers until the app unlocked it. The pattern kept a temporary task in one Pivot view. [LockablePivot source](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/Pivot/LockablePivot.cs) |
| ExpanderView and WrapPanel | ExpanderView revealed details in a row or group. WrapPanel moved items to the next line as space ran out. |
| ToggleSwitch and Rating | The switch set a binary value. The rating control updated the page model with a score. The Toolkit class was `Rating`. WinUI uses `RatingControl`. [Rating source](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/RatingControl/Rating.cs) |
| SlideInEffect, TiltEffect, TurnstileFeatherEffect, and navigation transitions | These effects applied to buttons, content, and page changes. In the library, tie effects to events and respect the reduced motion setting. |
| Map extensions | WP8 supplied `Pushpin` and `UserLocationMarker` for map markers. Use location data the host has permission to provide. [Map extensions](https://github.com/microsoftarchive/WindowsPhoneToolkit/tree/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/Maps) |
| TransferControl and PerformanceProgressBar | `TransferControl` showed background transfer status and a cancel action when available. `TransferMonitor` distinguished waits for network or power, active transfer, completion, and error. The Toolkit also offered a separate `PerformanceProgressBar`. [TransferControl and TransferMonitor](https://github.com/microsoftarchive/WindowsPhoneToolkit/tree/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/TransferControl) · [PerformanceProgressBar](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ProgressBar/PerformanceProgressBar.cs) |

### ListPicker in a form

In the Toolkit release, a single-select `ListPicker` expanded in place for up to five items when inline expansion was enabled. It opened a temporary page through `PhoneApplicationFrame` for longer lists, forced full-screen mode, or multiple selection.

In single selection, a tap applied the item. In multiple selection, Done applied the marked items to the form. Back or Cancel closed the page and kept the previous selection. `RecurringDaysPicker` used the same multiple selection mode and summarized the selected weekdays in a short label. [ListPicker](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/ListPicker/ListPicker.cs) · [ListPickerPage for WP8](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit.WP8/ListPicker/ListPickerPage.xaml.cs) · [RecurringDaysPicker](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/DateTimePickers/RecurringDaysPicker.cs)

A closed WinUI `ComboBox` shows the selected value. By default, arrow keys move focus and activating an item applies the selection. Use `SelectionChangedTrigger=Always` to select on focus changes for an immediate preview. In the library contract, track focus, preview, and applied value separately. [Combo box and list box](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/combo-box) · [Select from a list in a form](flows.md#38-select-from-a-list-in-a-form)

## Start, tiles and shell

| Surface | Purpose and owner |
| --- | --- |
| **Start and app list** | The system provides entry points to the app. The user controls pinning and order. The three Phone 8 tile sizes varied in density and the amount of information they could show. |
| **Primary and secondary tiles** | A primary tile represents the app. A secondary tile opens an area or item the user pins. A tile in a Hub preview stays inside the app. |
| **Live Tile and badge** | On supported platforms, a tile can show a value, image, short text, or count. Activation opens its destination. The app supplies data and the shell controls placement and display. |
| **Toast and Action Center** | A toast briefly shows a system notification. Phone 8.1 Action Center collected notifications even for unpinned apps and provided quick settings. Opening a notification could lead directly to content. |
| **Lock screen** | Phone 8 and 8.1 let users choose background and status providers. The library can supply data through a host adapter. |
| **Back, Start, Search, keyboard, and sensors** | The host supplies system events. The app handles Back and adapts to the space available when the keyboard opens. Start, system search, camera, microphone, and sensors depend on host capabilities. |
| **Charms and Windows 8/8.1 contracts** | Desktop Windows exposed shared surfaces for search, settings, Share, file selection, and devices. Availability varied by version. Phone 8.1 used its own entry points for these tasks. |

[Phone 8 Start](https://blogs.windows.com/windowsexperience/2012/11/02/the-story-behind-the-windows-phone-8-start-screen/) · [Phone 8.1 Action Center](https://blogs.windows.com/windowsexperience/2014/04/02/cortana-yes-and-many-many-other-great-features-coming-in-windows-phone-8-1/) · [UWP secondary tiles](https://learn.microsoft.com/en-us/windows/uwp/launch-resume/secondary-tiles-guidance) · [Windows 8.1 UX guidelines](sources.md#2014-pdf-page-map)

The Phone Store apps guide described three delivery channels. A tile showed a change. A toast called attention to an event the user could act on. A raw notification passed data to the app for processing. The historical toast showed an icon, a title, and a second line for ten seconds. Tapping it activated the app. [Essential graphics, visual indicators, and notifications](https://web.archive.org/web/20141012014027id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596109.aspx)

### Scheduled reminders

The Windows Phone Silverlight SDK defined a reminder by name, time, content, recurrence, and `NavigationUri`. Windows scheduled notifications can use `Tag` and `Group` together for lookup and cancellation.

Keep the schedule and destination in the app. Ask the host to schedule or cancel the reminder. Update the list when the host confirms the request. When the user opens a notification, look up the current item by ID before navigating through Frame. [Reminder in the Windows Phone SDK](https://learn.microsoft.com/en-us/previous-versions/hh203244(v=vs.110)) · [Scheduled notifications for Windows](https://learn.microsoft.com/en-us/windows/apps/develop/notifications/app-notifications/app-notifications-scheduled) · [Schedule, edit, and open a reminder](flows.md#33-schedule-edit-and-open-a-reminder)

The Phone 7 Reminders template shows a system overlay at the top of the app with Snooze and Dismiss buttons. Tapping the reminder opens details. The system controls the snooze interval. Put the purpose and time first so both fit in the available space. [Phone 7 templates, sheet 20](windows-phone-archive.md#windows-phone-7-package-contents)

### Live tile templates in Phone 8

| Template | Historical behavior | State to keep |
| --- | --- | --- |
| Flip | The tile alternates between two sides. Each side has its own image and text. | Both sides belong to one tile and share a destination. |
| Cycle | The tile shows a sequence of images. | The source provides the sequence. The view tracks the current image. |
| Iconic | The tile shows an icon, count, and extra information where the size permits. | Use the same event or section data for the count and image. |

The Phone 8 documentation for FlipTileData and IconicTileData specifies counts from 1 to 99. Zero hides the count. A Flip update can retain a field that has no new value. The library distinguishes keeping, clearing, and replacing a field. One content version covers the whole tile. When the size changes, show the matching variant. [Windows Phone 8 at BUILD](https://blogs.windows.com/windowsdeveloper/2013/08/08/windows-phone-8-tiles-lock-notifications-build-2-206/) · [FlipTileData](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj208605(v=vs.105)) · [CycleTileData](https://learn.microsoft.com/en-us/previous-versions/jj208147(v=vs.110)) · [IconicTileData](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj208800(v=vs.105))

Windows 10 UWP used separate APIs for the Iconic tile image, numeric badge, and pinning options. The library can supply all three adapters from one state object. [Special tile templates](https://learn.microsoft.com/en-us/windows/uwp/launch-resume/special-tile-templates-catalog) · [UWP secondary tiles](https://learn.microsoft.com/en-us/windows/uwp/launch-resume/secondary-tiles-guidance)

Phone 8.1 Store apps initially used a medium tile when pinned. Users could switch to any size with a logo in the manifest. The app supplied content for all supported sizes and the shell selected the current variant. [Windows Runtime tile sizes](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh781198(v=win.10))

### Lock screen in Phone 8 and 8.1

On Phone 8 and 8.1, the user chose a background provider and apps for status updates. **Quick status** showed a white icon with transparency and the primary tile count when available. **Detailed status** used primary tile text. For Flip tiles, the guides specified the wide variant when available and the medium variant otherwise. Keep the date, time, and notifications legible over the background. Microsoft recommended a fallback image in case of failure. [Lock screen for Phone 8](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj662927(v=vs.105)) · [Lock screen for Phone Store apps](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596116.aspx)

Keep the event source, count, summary, and permitted detail in the notification model. Use separate host capabilities for the lock screen and Start. Rely on the host for the user’s provider and status choices. [Lock screen and primary tile](flows.md#21-lock-screen-and-primary-tile)

### Library contract for the shell

Keep a stable tileId in the app model. Store the destination, theme, supported sizes, and current content with it. Let users pin, move, and remove tiles. Publish updates with a version or validity time. Route tile, link, and notification activations through the same checks and loading steps.

Use the host adapter to check support for system pinning, notification delivery, and lock screen updates. A demo can manage pinned links locally. Report a system pin only when the host confirms it.
