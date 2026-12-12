# User flows and behavior

[Table of contents](../README.md) · [Principles](foundations.md) · [Components](components.md) · [Sources](sources.md)

Each flow describes a task in a fictional app. Follow the steps in order. Use **Check** to verify the result. The library defines the rules for history, gestures, and state restoration. Links show how related platforms handle the same tasks.

## State owners

| Owner | State it stores | How it uses the state |
| --- | --- | --- |
| Host | Shell capabilities, external activation, environment settings, available space | Passes events to the application and performs system operations through an adapter. |
| Frame | Current `routeId`, parameters, and keyed history entries | Saves the outgoing page state. Handles Back and activates the next page. |
| Page | Container, navigation source, local modes, draft, and rules for leaving | Registers visible commands and handles unfinished work. |
| Hub / Pivot / TabView | Active section or tab and its local state | Sends the confirmed selection to the page. An independent document can have its own navigation context. |
| Document tab window | Key order and active tab | Accepts a transfer and activates the session. Closes the temporary window after its last tab returns. |
| Collection | Anchor `itemId` and offset, selected keys, selection mode, and expanded groups | Calculates visible rows from the data. On return, it restores the anchor after loading and layout. |
| Shared selection | Selected keys and selection order | Keeps selection in sync across sections. Gives the command bar one set of targets. |
| Queue | Keyed entries, processing order, and current position | Adds an entry for each track the user queues. Passes the active entry to the player. |
| Transfer session | Source keys, pending operation, and proposed insertion point | Shows a preview at the target. The collections update after confirmation. |
| Overlay | Trigger, focus scope, dismissal rules, and draft selection | Handles input while open. Restores focus on close. |
| Data model | Objects, query results, local drafts, and save state | Supplies current data when the user returns. The page restores its saved position in that data. |
| Synchronization | Stable submission IDs, confirmed versions, and the last attempt result | Updates the save state in local storage. The list and editor show the result from the same model. |

Each visit has its own view snapshot, even when two visits share a route. The snapshot stores IDs, filter settings, and a format version. On Back, the page reads current data from the model and restores the position and filter for that visit. If part of the snapshot is stale, the page uses the valid fields and finds the nearest useful position. [Pages and frames in Phone Store apps](https://web.archive.org/web/20140501211142id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596119.aspx)

```mermaid
flowchart LR
    Start["Tile or notification"] -->|destination| Frame["Frame and history"]
    Frame --> Hub["Hub page"]
    Frame --> Details["Details page"]
    Hub -->|open item| Frame
    Details -->|Back| Frame
    Hub -->|save keys| Position["Section, row, and focus"]
    Position -->|restore after Back| Hub
    Details -->|open| Overlay["Menu, picker, or dialog"]
    Overlay -->|Back closes the overlay| Details
```

## Windows Phone app structure models

Microsoft described seven models for Windows Phone 8 and 7.1. The Phone 8.1 guide covers the first five in this table. An app can combine models. For example, a Hub section can show a short list. Each item can open a page with its own Pivot. [App structure and navigation models](https://web.archive.org/web/20121102145906id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh202903(v=vs.105).aspx) · [Navigation patterns for Phone 8.1](https://web.archive.org/web/20140523051618id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596118.aspx)

| Microsoft model | How users navigate |
| --- | --- |
| Central hub with home-page menu | The home panel links to sections. Adjacent panels show some of their content. Frame opens the selected section or item. |
| Central hub with panel areas | Each panel represents a top-level area. Select an item to open its details. In the Microsoft example, one row has separate links to a post and its author. The author’s profile has its own Pivot. |
| App tabs | Tabs show different views or filters of the same content. Pivot tracks the active view. Frame tracks page history. Tabs can share an App Bar if its commands apply to every tab. |
| List with details drilldown | Select a row to open its details. Return to the same position in the list. The list can occupy the start page or a section in Hub or Pivot. |
| Uniform page shuffle | Each page uses the same layout for a different item of the same type. Phone 8.1 suggests Pivot for switching pages. Users can add, remove, or reorder items in settings. |
| Utility device | The main screen gives direct access to the controls for one task. |
| Game design | The archived guide lists game scenarios for Silverlight and XNA. |

Microsoft recommended up to **four areas** for independent panels. The app could start on the first panel or the last selected panel. The separate Phone Hub guide allowed up to **five sections**. In the home-page menu model, each task has its own page. Back returns to the overview, where the user can choose another area. [Independent panels of Phone 8.1](https://web.archive.org/web/20140606145944id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596101.aspx) · [Hub with Phone 8.1 Home Menu](https://web.archive.org/web/20140606145135id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596100.aspx) · [Phone Hub, pp. 131–135](sources.md#2014-pdf-page-map)

The Phone 8.1 App tabs guide shows how Pivot can filter one data set or show different views of one subject. Select a header to switch tabs. When the context changes, the App Bar shows commands for the current content. [App tabs in MSDN](https://web.archive.org/web/20140430155135id_/http://msdn.microsoft.com/en-us/library/windows/apps/dn596099.aspx) · [List with details drilldown in MSDN](https://web.archive.org/web/20141006051436id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596115.aspx)

For large collections, the Windows 8.1 desktop guide describes a hierarchy from Hub to section to details. Semantic Zoom can help users find a section in a long overview. In a flat layout, users switch between peer pages, tabs, or modes through the content or the top bar. [Navigation patterns for Windows Store apps](https://web.archive.org/web/20140417010223id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh761500.aspx)

## 1. Open details and return to the overview

1. Swipe from **New** to **Favorites** in the Catalog app’s Hub. The page receives the confirmed `sectionId` when the swipe ends.
2. Select a card. The app saves the `sectionId`, `itemId`, list position, and focus target. Frame opens the route for that card. A separate section link opens all favorites.
3. Select Back. The app restores **Favorites** with current data. If the item still exists, it scrolls the card into view and restores focus.
4. If the card no longer exists, focus the nearest available card or the section heading. If the collection is empty, show an explanation and the next available action.

**Check.** Two horizontal swipes result in one current Hub position. Opening a card adds one history entry. One Back request returns to the source card. The motion setting changes only the visual transition. [Phone Hub, pp. 131–135](sources.md#2014-pdf-page-map) · [Connected animation](https://learn.microsoft.com/en-us/windows/apps/develop/motion/connected-animation)

## 2. Use Pivot to switch filters

1. Open the Records page. **All**, **New**, and **Marked** use the same data model. Each filter has its own scroll anchor.
2. Switch filters with a header, a swipe, or the keyboard. Each action raises one filter change event. Frame stays on the page. Opening a record’s details is a separate navigation step.
3. Refresh the data. If **New** has no records, it shows an empty state. A refresh keeps the current filter active.
4. Return from details. The page restores the filter. If the record no longer matches, the section stays active and focus moves to a nearby record or the header.

In Microsoft’s WinJS sample, multiple selection sets `Pivot.locked` to keep the current section active. Tapping a row toggles its selection. Leaving selection mode unlocks Pivot and lets a tap open the record again. Use this pattern for selection within one section. [Phone 8.1 sample source](windows-phone-archive.md#sample-source-analysis) · [Select items across sections](#28-select-items-across-sections-and-add-them-to-a-queue)

**Check.** Back from details restores the last filter. On the list page, Back exits selection mode before it can return to the previous route. Headers, swipes, and the keyboard can then switch filters again. In the Metro profile, Pivot wraps in both directions. Assistive technology encounters each item only once. [Phone Pivot, pp. 161–164](sources.md#2014-pdf-page-map) · [WinUI Pivot](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pivot)

## 3. Back closes the current context

The library handles each Back request once. Use the first applicable context in the table. When app history is empty, the host adapter decides what happens in a browser, a desktop window, or a device with system Back.

Windows Phone certification checked that Back closed dialogs, context menus, and the on-screen keyboard. Back returned from a nested page and exited the app from its main page. The main page could ask for confirmation. Games had a separate rule for pausing play. [Specifications, section 5.2.4](https://web.archive.org/web/20140424024354id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/develop/hh184840(v=vs.105).aspx) · [Microsoft’s certification examples](https://blogs.windows.com/windowsdeveloper/2014/01/10/top-windows-phone-app-certification-failures-and-how-to-avoid-them/)

The Windows Store guide for Windows 8.1 desktop apps describes an on-screen Back button for hierarchical navigation. In a flat layout, users switch sections through the content or the top bar. On phones, the shell sets the rules for hardware Back. [Guidelines for back buttons](https://web.archive.org/web/20140413025233/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn439322.aspx)

| Current state | First Back request | Next Back request |
| --- | --- | --- |
| An overlay is open above the page | Close the top overlay if it allows dismissal. An overlay that requires a response keeps control until it has a result. | Handle the new topmost context. |
| The system keyboard handles Back | The host closes the keyboard. Fields retain their input. | Apply the app's Back policy. |
| Temporary search or multiple selection is active | Exit the mode. If search has its own route, use Frame history. | Go back in history. |
| The editor has an unsaved draft | Ask the user to confirm leaving. Keep the original route. | Cancel the confirmation if the dialog allows it. |
| A details page has a previous history entry | Return to the previous entry. | Handle the context of that page. |
| Application history is empty | Let the host handle Back. For example, the device shell can return to the previous system surface. | Follow the host policy. |

**Check.** With a picker open over an unsaved draft, the first Back closes the picker. The second asks what to do with the draft. If the original control disappears during the transition, focus moves to a stable control on the current page. [Back button, Phone 7 guide, page 110](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=56) · [Navigation history and Back](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-history-and-backwards-navigation)

## 4. Top-level items and document position

1. Open **Projects** from the NavigationView side pane in a wide window or the adaptive pane in a narrow window. Resizing preserves the selected item, page, and settings.
2. Set a history policy for top-level items. Switching between peer sections can replace the current entry. Opening details adds an entry.
3. Select an ancestor in the **Projects / North / Tasks** BreadcrumbBar. The app updates history according to its policy. The active route determines the selected navigation item and the page heading.
4. Switch between independent TabView tabs. Each tab keeps its state. Closing a document checks for an unsaved draft. Closing an adjacent tab preserves the active context.

**Check.** A deep link into **Projects** highlights that section. After Back, the selected item matches the route. A breadcrumb opens its ancestor even with little browsing history. [Navigation basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics) · [NavigationView, BreadcrumbBar and TabView](sources.md#winui-control-reference-links)

## 5. Overflow, context commands, and confirmation

1. Find **Add** on the page. It stays visible. **Export** is in the overflow menu. The context menu for **Record 34** offers **Rename** and **Delete**.
2. Select the ellipsis to open the overflow menu. The Phone profile also shows icon labels. Back or a second press on the ellipsis closes the menu and returns keyboard focus to the trigger.
3. Select **Delete**. The app stores the record ID, closes the menu, and opens a dialog. Cancel keeps the record and restores focus. On confirmation, the button shows progress and blocks duplicate requests.
4. Check the result. On success, focus moves to the next visible row. On failure, the app shows the error where the user can retry.

**Check.** A right-click, a long press, and the keyboard target the same record. If the record disappears while the menu is open, confirmation stops the operation and explains why. [Phone Application Bar, pp. 30–37](https://tableless.github.io/exemplos/pdf/guidelines-interface-mobiles/UI%20Design%20and%20Interaction%20Guide%20for%20Windows%20Phone%207%20v2.0.pdf#page=16) · [CommandBar and dialogs](sources.md#winui-control-reference-links)

## 6. Long lists, group navigation, and selection

1. Select a group heading in **Authors** to open the letter overview. The desktop profile can also offer Semantic Zoom.
2. Select a letter to return to the first available item in that group. Cancel restores the previous anchor. The overview uses letters from the actual groups and sorts them by locale.
3. Choose **Select** to enter selection mode. A tap toggles the row’s selectedId in the set of selected keys. The command bar shows the count and commands for the selection.
4. Press Back to restore normal row activation. Define how a filter change affects selection. If hidden records stay selected, include them in the count and show that commands also apply to them.

**Check.** Scrolling through a virtualized list preserves selected keys. Deleting a record removes its key from the selection. A bulk command acts on all selected keys, including those outside the viewport. [LongListSelector SDK](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj208486(v=vs.105)) · [Semantic Zoom](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/semantic-zoom) · [ListView and GridView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/listview-and-gridview)

## 7. List and details on narrow and wide screens

1. Select a project on a narrow screen. Details fill the screen. The list stores its anchor and the active row.
2. Widen the window. Details move beside the list. Frame adapts the current view without a new navigation step. The app keeps the same selectedId and editor state.
3. Select another project in the wide layout. The app applies the unsaved draft policy before it changes the details.
4. Narrow the window again. Details fill the screen. Back restores the list in its previous context. In the wide layout, Back can clear the selection or return to a previous location, depending on the history entry.

**Check.** Repeated width changes preserve the project, error state, and text input. The history length stays the same. [List/details](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details) · [TwoPaneView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/two-pane-view)

## 8. Search and suggestions

On Phone 8.1, the hardware Search key opened system search. Apps used their own field or command for in-app search. [First look at Windows Phone](https://web.archive.org/web/20140531182055id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596110.aspx)

1. Select the search command. It opens the field or search route and gives the field focus. The app waits for the input method editor (IME) to finish composition before it sends the query.
2. Type a query. Suggestions match the current text. The app checks each response against its query and ignores stale responses. Selecting a suggestion or pressing Enter performs the indicated action, either filling the field or opening a result.
3. Check the results area. It distinguishes empty input, loading, no matches, results, and errors. A search within the current page can show the match number.
4. Press Back to close suggestions. The next Back follows the overlay or route policy. Returning from a result restores the query and position.

**Check.** Enter “a”, “av”, then “aut”. Only results for “aut” remain. Arrow keys move through suggestions. The field keeps its accessible name. [Search in Guide 2014, pages 184 and 302](sources.md#2014-pdf-page-map) · [AutoSuggestBox](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/auto-suggest-box)

## 9. Form, picker and unfinished draft

1. Open the editor. It loads the source data and keeps a separate draft. Changing a value marks the form as dirty. Each field error identifies the field, its value, and where to correct it.
2. Open the date picker. It holds a tentative date. Accept applies the date to the page draft. Cancel restores the previous value. Touch and an external keyboard offer the same choices.
3. Select **Save**. The app validates the draft, prevents duplicate saves, and shows progress for the operation. If the save fails, the form keeps the input.
4. Try to leave with unsaved changes. A dialog offers to stay, discard changes, or save if available. A successful save resumes the original navigation request once.

**Check.** Canceling the picker leaves a clean form unchanged. Escape closes the picker. Back on a dirty form opens the confirmation dialog. The app processes each save result once. [WinUI forms, dialogs, and pickers](sources.md#winui-control-reference-links) · [Guidelines for form layouts, page 314](sources.md#2014-pdf-page-map)

## 10. Swipe, scroll, and axis conflicts

1. Press a row in Pivot. The row shows its pressed state and waits for release before activation.
2. Move past the gesture threshold. One control takes ownership. The list handles vertical movement. Pivot handles horizontal movement unless a nested control owns that area. The host has priority for system edge gestures.
3. Give cards that need horizontal swipes a separate screen or a dedicated gesture area. Provide an accessible button or menu command for each gesture. Starting a drag cancels a pending long press.
4. Release the pointer. The owner completes the movement or restores the previous position. On `pointercancel`, loss of pointer capture, or an orientation change, the control clears the pressed state, releases capture, and keeps the last confirmed state.

**Check.** Diagonal movement near the threshold keeps one owner. A completed swipe does not activate the row. The next tap works after the control releases pointer capture. [Phone Pivot and Phone Hub](sources.md#2014-pdf-page-map) · [Touch interactions](https://learn.microsoft.com/en-us/windows/apps/design/input/touch-interactions) · [SwipeControl](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/swipe)

## 11. Refresh, empty state, and error

1. Open the collection. On first load, the empty area shows a loading indicator. During a refresh, existing data stays interactive. The indicator disappears on completion, cancellation, or error.
2. Trigger a refresh with a gesture, a command bar button, or a restored connection. Allow one active request per area or check the generation of each response.
3. Check the result. A successful refresh preserves the anchor, displays new records, and briefly announces completion. An empty collection explains why it is empty. On failure, show an inline status and retry action beside existing data. If no data is available, show the error in the collection area.

**Check.** Existing records stay interactive after a refresh error. Cancellation shows no error. A successful retry loads the data and clears the indicator. [Phone Hub and Progress Controls](sources.md#2014-pdf-page-map) · [Pull-to-refresh](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pull-to-refresh) · [InfoBar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/infobar)

## 12. Tile pinning, updates, and activation

1. Select **Pin** on the **Route to the Park** card. If the host supports pinning, it confirms the result. Cancel leaves the UI unchanged.
2. Associate the tile ID with the route and parameters. The small tile identifies the destination. Larger sizes add details. Background updates refresh the content and its expiration time.
3. Select the tile. The host sends its parameters to the router. The router resolves the destination on cold start or while the app is running. If the item is missing, the page explains why and links to the related section.
4. Sign in if the destination requires it. The app resumes the original request after sign-in. If the app opens details on cold start, Back follows host policy or returns to a parent page the app added to history.

**Check.** Different items open different destinations. Unpinning removes the shell entry and keeps the item. After an account change, the text and count reveal no private data from the previous account. [Phone 8 Start](https://blogs.windows.com/windowsexperience/2012/11/02/the-story-behind-the-windows-phone-8-start-screen/) · [Secondary tiles design guidance](https://learn.microsoft.com/en-us/windows/uwp/launch-resume/secondary-tiles-guidance)

On Phone 8, creating a secondary tile opened Start. Back returned to the app. The command could switch between **Pin** and **Unpin** to match the selected item. In the library, the host adapter handles the switch to the shell and confirms placement. [Tile design guidelines for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj662929(v=vs.105))

## 13. Toast, notification center, and reactivation

Phone Store apps used tiles, toasts, and raw notifications for different purposes. A tile can report a change. A toast can invite immediate action. The app processes raw notification data and can update its state. [Essential graphics, visual indicators, and notifications](https://web.archive.org/web/20141012014027id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596109.aspx)

1. Trigger a new event. The model updates. The app sends the host a short message and a toast destination or updates the count for the relevant area.
2. Let the toast expire. The current route stays active. Opening the toast or its entry in notification history sends the same type of destination. The app can resolve it on launch or while running.
3. Open the notification again after someone reads or deletes the item. The app shows its current state and a path to the related section. The notification and count follow changes in the model.

**Check.** Activating the same notification twice keeps one copy of the destination open. The count matches the data. Actions remain available after the toast disappears. [Phone 8.1 Action Center](https://blogs.windows.com/windowsexperience/2014/04/02/cortana-yes-and-many-many-other-great-features-coming-in-windows-phone-8-1/) · [Tiles and Notifications, pp. 355–388](sources.md#2014-pdf-page-map)

## 14. System pickers, Share, and the app boundary

1. Select **Attach File** to open the system picker. The page saves the draft and associates the request with its context.
2. Return from the picker. Cancel keeps the draft intact. If the picker returns a file, check that the app can open it and that the original page is available. Attach the file once when the original context is ready.
3. Select **Share** to send the chosen data to the system. When the app receives shared data, it first shows the available action and import destination.
4. Keep the page position during a temporary loss of focus. If the system lacks the integration, offer another way to perform the same operation when possible.

The Phone 8.1 sample calls `PickSingleFileAndContinue`. On reactivation, the app prepares Frame and restores state if the process ended. Then `ContinuationManager` forwards the event to the current page. The page shows the file name or a cancellation message. The library also stores the draft key with the request so the restored form can verify the result. [File picker sample source](windows-phone-archive.md#sample-source-analysis)

The Windows Store guide delegates opening a file in another app to the system. The app supplies a file or URI and the point where the user invoked the command. If the user needs to select a handler, the shell shows **Open With** next to that point. [Guidelines for file types and URIs](https://web.archive.org/web/20140502075523/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh700321.aspx)

**Check.** Closing the picker never duplicates an attachment. Users can recover from errors without losing work. A late result cannot update a different item. [Contracts, Share and File Pickers, pp. 25–85](sources.md#2014-pdf-page-map) · [Comparison of Windows 8 and Phone 8](sources.md#windows-phone-8-and-windows-8)

## 15. Suspension, restoration, and environment changes

1. Switch away from the app. The host gives the app time to save state. Frame stores a minimal snapshot of the route, section, anchor, filter, and any recoverable draft.
2. Return to the app. A running process checks the current model against the data. After a cold restart, the app loads the snapshot and validates the route and parameters. It restores data and layout before position and focus.
3. Open an explicit external destination. It takes precedence over the saved route. If the editor was active, the host applies the draft policy before switching destinations.
4. Connect an external display or resize the window. The layout adapts. The host determines whether displays can have independent views and input, as in the historical Continuum experience.

**Check.** If a record is missing, the app returns to the nearest available context. Repeated restoration does not repeat a write. Unfinished work remains available after a resize or theme change. [Tombstoning and the Zen of Async](https://learn.microsoft.com/en-us/archive/msdn-magazine/2012/october/windows-phone-tombstoning-and-the-zen-of-async-for-windows-phone) · [Continuum for phones](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/continuum-phone)

## 16. Theme and behavior settings

1. Open **Design** through its normal route. The toggle applies its setting immediately. The radio group offers **System**, **Light**, and **Dark**.
2. Select a mode. The app updates shared theme tokens. The selected rows, current section, and open dialog stay the same. The focus indicator remains visible against its background.
3. Change the host theme or accent. In **System** mode, the app follows the host. An explicit local theme stays selected. If saving fails, the app shows the actual state and offers a retry.
4. Enable a system contrast theme. Active states use contrasting brushes. The open dialog, list selection, and focus remain intact. Turning off the contrast theme restores the previous mode.

**Check.** Changing the system theme while editing updates the field’s appearance and keeps the caret and draft. Focus remains visible in a dialog under a contrast theme. Reopening settings shows the saved mode. [Theme resources for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff769552(v=vs.105)) · [ThemeResource in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/themeresource-markup-extension) · [ToggleSwitch](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/toggles)

## 17. View media, enter full screen, and zoom

1. Open a photo in the **Album** grid by its itemId. FlipView uses the same item order while the viewer stays in this collection.
2. Swipe at the default zoom level to change photos. When zoomed in, drag to pan and pinch to zoom. Buttons or keys still open adjacent photos. If a photo disappears, the viewer opens the nearest available photo or returns to the collection.
3. Enter full screen. Panels can hide, but users must have a way to restore the controls. The host handles system notifications. Back exits full screen before it returns to the list. The buffering indicator and playback position track separate states.

**Check.** Panning a zoomed image keeps its itemId. Rotation and resizing keep the photo open. After full screen, focus is available on the controls or in the original collection. [Full-screen mode and orientation of Phone 8.1](https://web.archive.org/web/20140501211142id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596119.aspx) · [FlipView, ScrollView and Media Playback](sources.md#winui-control-reference-links)

## 18. Switch between pages of the same type

1. Switch cities in the forecast app with a swipe, a button, or the keyboard. Each city has a stable key and the same page layout. Switching changes the active key in the user’s preferred order.
2. Open city management from the App Bar. **Add City** opens a search and adds the selected city. Users can also reorder or remove cities. Reordering keeps the active key. Removing the active city opens the next available city or the empty state.
3. Press Back to return from city management to the forecast. Switching cities adds no route entries. Returning from a day’s forecast restores the city key and scroll position.

**Check.** Reordering preserves the current city. Removing it opens the expected neighbor. An empty list offers **Add City**. Swipes and buttons follow the same order. [Uniform page shuffle for Phone 8.1](https://web.archive.org/web/20140618190016id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596124.aspx) · [View elements inside the Phone 8.1 page](https://web.archive.org/web/20140501211142id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596119.aspx) · [FlipView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/flipview)

## 19. Take, confirm, and reopen a photo

On Phone 8, a Lens could open its viewfinder from the system camera. Microsoft described both direct capture and capture with confirmation. The system viewer could reopen a photo in the app if it had an associated viewing or editing mode. This flow requires a host that supports external photo activation and transfer. [Lens design guidelines for Windows Phone](https://web.archive.org/web/20121103005627/http://msdn.microsoft.com/en-us/library/windowsphone/design/jj662922(v=vs.105).aspx)

1. Launch the camera. The host passes the launch context to Frame. The viewfinder offers capture and exit controls. Rotation updates the layout and keeps explicitly selected camera modes.
2. Take a photo. In direct mode, the host saves it and the viewfinder waits for confirmation before accepting more input. In confirmation mode, the app creates a temporary photo. **Save** stores it and **Cancel** releases it. Both return to the viewfinder.
3. Open a photo from the system viewer. Frame finds the photo by ID. After an edit, **Save a copy** confirms the result on the edit screen. Back returns through the host to the selected photo in the system viewer.
4. Check the fallback when linked data is missing. The page shows the standard image if available. Otherwise, it reports that the photo is unavailable. Each additional save requires a separate confirmation.

**Check.** Canceling the preview leaves the saved photo count unchanged. Launching from the viewer opens the selected photo. The current screen shows the result of saving a copy. If linked data is missing, users can still view an available image. [Lens Recommendations for Phone Store Apps](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596114.aspx) · [Lens in consolidated PDF, page 33](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=33)

## 20. Adaptive command bar

1. Open the document list in a wide window. The command bar shows **Create**, **Sort**, and **Filter**. The ellipsis opens more actions. **Filter** shows its toggle state.
2. Narrow the window. **Filter** moves to the overflow menu and keeps its state and keyboard shortcut. It returns to the bar when space permits.
3. Select rows. The bar switches to commands for the selected documents. Moving these commands preserves their target IDs. If all selected documents disappear, the context menu closes and focus returns to the list.
4. Invoke a command from the open menu. It checks that its target is still available. Resizing during execution keeps the operation status and result in one place.

**Check.** **Filter** controls the same setting and shows the same state on the bar and in the menu. Focus stays on an accessible control. A selection change while the menu is open cannot redirect a command to unintended documents. [CommandBar](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/command-bar) · [Collections and direct manipulation](components.md#collections-and-direct-manipulation)

## 21. Lock screen and primary tile

1. Choose an app for lock screen status in shell settings. A separate provider can supply the background. The host reports which roles it supports and which are enabled.
2. Trigger an event. The primary tile and related views update. The host receives an icon and any available count for quick status. Detailed status uses short text. The historical Phone 8 adapter used wide or medium Flip tile text according to platform rules.
3. Disable lock screen status to stop publishing it. Start tiles keep their own settings. If the background provider supplies no image, the host uses a default image.
4. View the events in the app. The model recalculates the count. Each adapter receives that count on its next update.

**Check.** Disabling status removes it from the lock screen. A zero count clears the number. If wide Flip tile data is missing, the historical profile uses the medium tile text. [Phone 8 Lock Screen Guide](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj662927(v=vs.105)) · [Guide to Phone Store Apps](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596116.aspx)

## 22. Shared collection with phone and desktop navigation

During Windows 10 development in 2015, Microsoft described a Photos design with two ways to switch between the collection and albums. On a phone, users could swipe Pivot with one hand. On a PC, they could use a menu. [Windows 10 Design](https://blogs.windows.com/windowsexperience/2015/04/29/windows-10-design-getting-the-balance-right/)

1. Switch between **Collection** and **Albums**. Each has a stable key. The narrow touch layout uses Pivot. The desktop layout uses NavigationView. Both update the same active section in the model.
2. Open a photo. Frame adds a history entry. Changing the input device or window size keeps the section and photo active. The shell adapts the layout to the available space.
3. Return from the photo. Frame restores the section and collection anchor. If the original focus target has disappeared, focus moves to its visible equivalent in the current layout.
4. Update the NavigationView selection programmatically during restoration. The selected item reflects the route without triggering a second navigation request.

**Check.** A Pivot swipe and a NavigationView selection open the same section with the same history. In both layouts, Back from a photo returns to the saved item. [NavigationView](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/navigationview) · [List/details](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details)

## 23. Run a command by voice

On Phone 8.1, a system voice command could launch a specific task. For in-app recognition, Microsoft recommended a microphone button in the App Bar and an example phrase for the current screen. The guide advised asking for confirmation when confidence was low. After repeated failures, users could type or stop recognition. Short phrase lists supported local recognition. Built-in dictation required a network connection. [Speech design guidelines](https://web.archive.org/web/20141022104513id_/http://msdn.microsoft.com/en-us/library/windows/apps/dn596121.aspx) · [Cortana integration and recognition patterns](https://blogs.windows.com/windowsdeveloper/2014/09/23/cortana-integration-and-speech-recognition-new-code-samples/)

1. Select the microphone button to start recognition through the host. Text shows when the app is listening, processing, or stopped. A screen reader can announce each state. Cancel returns focus to the button.
2. Speak a command. The app maps the phrase to a command and its parameters. If several matches are possible, the app offers a choice. On error, users can retry or use an on-screen control.
3. Launch the same task by voice from the system. The adapter passes the same destination to Frame. If the action requires confirmation, the app prepares it and shows the target before proceeding.
4. Stop recognition. The app uses the request ID to ignore late results. Each new request gets a new ID and retains only the stable page context.

**Check.** Speech and the visible command open the same destination. An ambiguous result keeps the original screen open until the user chooses. Cancel clears the indicator and prevents late results from opening another route. [System Contracts for Windows Phone 8.1](sources.md#windows-81-and-windows-phone-81)

## 24. Hub with mixed data and partial loading

1. Open the catalog Hub in a wide window. It shows priority content, featured collections, recent items, and help. Each section has its own key and data source. Visible sections load first. The rest load without blocking the visible content.
2. Select the collections heading to open the full list, or a card to open one item. Moving keyboard focus to an adjacent heading brings it into view without adding a Frame entry.
3. Retry a section that failed to load. Other sections and their commands stay available. Before applying a late response, check the section key and request version so a removed section cannot update the view.
4. Narrow the desktop window. Hub stacks the same sections vertically. Returning from details restores the section and anchor item. After an axis change, reuse the previous offset only if it fits the new layout.
5. Select a section in the Semantic Zoom overview. Hub finds it by key. Back from the full section page restores the original Hub.

**Check.** Visible sections work while other sections load. An error in one section leaves cards in other sections usable. Returning after a resize restores a meaningful anchor. An overview selection moves Hub. Opening details adds a Frame entry. [Hub for heterogeneous data](https://blogs.windows.com/windowsdeveloper/2014/02/05/introducing-the-new-hub-control-for-heterogeneous-data/) · [Semantic Zoom in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/semantic-zoom)

## 25. Phone Hub and current section commands

1. Open a Hub with **Review**, **Recent**, and **Favorites**. The first section uses a minimal command bar. The menu offers global app commands.
2. Swipe to **Recent**. When it becomes the first visible section, the bar switches to compact mode and shows **Clear Recent** as the primary command. The visible edge of the next section suggests another swipe.
3. Swipe to the next section. The bar hides **Clear Recent** and returns to minimal mode. If the menu is open when the context changes, it closes and focus returns to the current section.
4. Open a card from **Recent**. Back restores the section, anchor row, and section commands. Invoking a command passes the section ID. On confirmation, the app checks that the context still applies before acting.

**Check.** The first visible section controls the bar even when part of the next section is visible. Swiping adds no Frame entry. Back restores the same commands. With two sections, swipes stop at either end. [Phone Hub and AppBar in Microsoft Sample](https://blogs.windows.com/windowsdeveloper/2014/07/22/tips-and-tricks-for-using-xaml-controls-in-your-universal-windows-apps/) · [How Back handles the current context](#3-back-closes-the-current-context)

## 26. Open a map and return to a selected location

1. Select **Open Map** in the **Nearby** Hub section. The section contains a static map preview and a list of places. A swipe over the preview still moves Hub. Opening the map adds a Frame entry with the search area, section key, and return focus target.
2. Explore the full map with touch or the keyboard. Users can pan, zoom, and open a list of places. The saved area and selection work without geolocation. If the user requests their location, the map uses the host’s result.
3. Select a marker. The map shows a short description without adding history. The command in the description opens the place details. Frame saves the selected point, visible bounds, and zoom level. A data refresh can update the map without changing its position.
4. Press Back from details. The map restores its previous area and focuses the description. If the marker is gone, the map keeps the area and focuses the list of places. The next Back returns to **Open Map** in Hub.

**Check.** A swipe over the preview moves Hub. On the map page, the same swipe pans the map. From details, two Back requests return first to the map and then to the original Hub section. If geolocation fails, users can still pan and explore places in the current area. [Phone Hub](https://web.archive.org/web/20140408233046id_/http://msdn.microsoft.com/en-us/library/windowsphone/design/dn596112.aspx) · [Guidelines for Maps](https://web.archive.org/web/20140408235720id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn596102.aspx)

## 27. Shell activation and a shared player

Microsoft’s information architecture template shows three system entry points into a music app. It includes a sign-in branch, Panorama, search, a library, recent tracks, context commands, and several paths to the player. [IA Sample, archival PDF](https://web.archive.org/web/20121118220154id_/http://cmsresources.windowsphone.com/devcenter/en-us/downloads/IA_sample.pdf)

1. Launch the app from the app list, a tile, or a system music surface. The host adapter passes the destination to Frame. If the destination requires sign-in, the app stores it and opens the sign-in form.
2. Sign in if required. A failed attempt keeps the form and pending destination available for retry. Success opens the destination once. Cancel clears it. The overview provides access to the library, recent tracks, and search.
3. Open a track. The player receives the track key and queue context. It owns playback and position. The source view keeps its position and filter. The player menu uses the same key so its commands target the displayed track.
4. Press Back to close the player menu. The next Back restores the list or search with the same filter. Host policy determines whether playback continues. Reopening the current track resumes at its saved position.

**Check.** Search and recent tracks can open the same track. Each view regains its position on return. A successful sign-in after a failed attempt opens the pending destination once. Canceling sign-in clears the destination. [Application structure template](https://web.archive.org/web/20121118220154id_/http://cmsresources.windowsphone.com/devcenter/en-us/downloads/IA_sample.pdf) · [System activation and return](#12-tile-pinning-updates-and-activation)

## 28. Select items across sections and add them to a queue

1. Select a track in **Audio Records**. A tap opens it. In the Windows Store profile, a short swipe perpendicular to the scroll direction selects the track. The **Select** command offers the same action without a gesture.
2. Select another track in a different group. The selection shows both tracks with their available titles. The count and command bar use the same keys. Scrolling and filtering preserve the selection.
3. Choose **Add to queue**. The command resolves the keys and creates queue entries in the order shown in the collection. The queue then controls playback order. Adding the same track again creates a separate entry.
4. Press Back to close the selection view and restore focus to its trigger. If a track disappears from the catalog, the collection updates the count. If it disappears during the operation, the command reports which track it skipped.

**Check.** A tap opens a track. A cross-slide selects it. Switching groups preserves the count and selected keys. Adding a track twice creates two queue entries and leaves one track in the collection. [Guidelines for cross-slide](https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-cross-slide) · [Player and queue context](#27-shell-activation-and-a-shared-player)

## 29. Drag and reorder

1. Drag the selected records by the handle. The source captures the keys and the original list version. Scrolling and row activation work as usual until the drag takes control.
2. Hover between items. The target shows the insertion point and available operation. The preview can move adjacent rows. The model keeps its original order until confirmation.
3. Release the pointer. The command checks the source records, target group, and insertion boundaries. On success, focus follows the moved item. On error or cancellation, the preview disappears and the list returns to the confirmed order.
4. Transfer records between lists. The target confirms insertion. For **Move**, the source removes the records only after confirmation. **Copy** keeps both copies. Keyboard commands for reordering and transfer use the same keys and checks.

**Check.** Canceling, dropping on an invalid target, or losing the target during a drag preserves the order. Keyboard and pointer transfers give the same result. Only a successful **Move** removes source records. A screen reader announces the operation and final position. [Drag and drop](https://learn.microsoft.com/en-us/windows/apps/develop/data/drag-and-drop) · [ListViewBase.CanReorderItems](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.listviewbase.canreorderitems?view=windows-app-sdk-1.8)

## 30. Refresh a collection and keep focus

1. Filter **Applications** by status with the keyboard. On return to the list, the filter exposes its expanded state. Each row exposes its name and selection state. The command bar uses the same selected keys as the list.
2. Refresh the results in the background. The page updates the groups and count while preserving the route, active row, and position. The status area announces changed results after the update.
3. Remove the active row. Focus moves to the nearest available row in the same order. If no rows remain, focus moves to the relevant filter button. A message explains why the original row disappeared.
4. Open the row actions with the keyboard or assistive technology. The menu receives the current row key and restores focus on close. A command bar button performs the same action on the same item.

The Phone 8.1 XAML GridView sample renders a row in stages and clears its container before reuse. In a virtualized library list, the row data identifies the anchor, focus target, and current command. A reused container receives the new item’s content and accessibility information together. [GridView activation and reuse sample](windows-phone-archive.md#sample-source-analysis)

**Check.** An unchanged result preserves focus without another announcement. After a row disappears, keyboard navigation continues in the list or at the filter. A screen reader can identify the name, role, selection state, and available commands. [Windows 8.1 accessibility guidance, pp. 390–393](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=390) · [UI Automation in WinUI](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/custom-automation-peers) · [Testing with Narrator](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility-testing)

## 31. Save locally and send later

In the Tailspin example for Windows Phone, the UI reads questionnaires and answers from local storage. A synchronization service downloads data and sends completed questionnaires asynchronously. [Building the Mobile Client](https://learn.microsoft.com/en-us/previous-versions/msp-n-p/gg490771(v=pandp.10)) · [Using Services on the Phone](https://learn.microsoft.com/en-us/previous-versions/msp-n-p/gg490772(v=pandp.10))

The historical `TransferMonitor` showed when a transfer had to wait for Wi-Fi or power. It showed indeterminate progress when the total size was unknown. In this flow, the queue entry shows transfer status separately from the questionnaire’s local save status. [TransferMonitor source](https://github.com/microsoftarchive/WindowsPhoneToolkit/blob/4e4fd5d36c769c004f7ccc7daf78a5ffb8ef18df/Microsoft.Phone.Controls.Toolkit/TransferControl/TransferMonitor.cs)

1. Open a local questionnaire from the **Forms** list. Enter answers and save the draft. The editor confirms that the draft is on the device. Back returns to the same list position.
2. Select **Send**. The app captures the current version of the answers and creates a submission. If the network is unavailable, the list shows that the submission is waiting. Fields and attachments stay in local storage.
3. Select **Retry** after a network error. The record stays available. The synchronization service reuses the submission ID. The list shows **Sent** when the server confirms the submitted version.
4. Reopen the app. It restores the queue and saved draft independently of Frame history. If the submission completed while the app was closed, the list shows the confirmed status and restores focus to the previous record.

**Check.** Users can open and save a questionnaire offline. A retry after a lost connection uses the same submission ID. A late confirmation updates the submitted version and preserves later edits. [Local Storage and Asynchronous Synchronization in Tailspin](https://learn.microsoft.com/en-us/previous-versions/msp-n-p/gg490771(v=pandp.10)) · [Return after suspension](#15-suspension-restoration-and-environment-changes)

## 32. Forms and the on-screen keyboard

1. Select the website field in a contact. It requests a URL keyboard layout. Pasting and typing with a hardware keyboard use the same input handling and validation.
2. Open the on-screen keyboard. The host reports the visible area. The form scrolls the field, its label, and any current error into view. **Save** remains available on the visible bar or through the form commands.
3. Move to the next field. The form retains the draft and tracks the active field through context menu use and rotation. A layout change repositions the field within the available area. Closing the menu restores focus.
4. Press system Back. If the keyboard handles it, the keyboard closes. The page restores the available area and keeps the input. The next Back applies the editor’s exit policy.

**Check.** In a short landscape window, the active field and action stay visible. If the platform resizes the viewport, the form accounts for the bottom inset only once. Pasted and typed URLs pass the same checks. [Designing input for Phone 7](https://web.archive.org/web/20101213163400id_/http://msdn.microsoft.com:80/en-us/library/gg490770.aspx) · [Screen keyboard in Windows](https://learn.microsoft.com/en-us/windows/apps/develop/input/respond-to-the-presence-of-the-touch-keyboard) · [Input scope](https://learn.microsoft.com/en-us/windows/apps/develop/input/use-input-scope-to-change-the-touch-keyboard)

## 33. Schedule, edit, and open a reminder

1. Set a reminder time on the task card. The app stores the rule, such as 9:00 local time, and calculates the corresponding instant for the host. The list shows **Scheduled** only after the host confirms scheduling.
2. Change the time or cancel the reminder. The host uses the same key to replace or cancel pending delivery. On failure, the UI shows the last confirmed state and offers a retry. A time zone change recalculates the instant for a local time rule.
3. Open the notification when the system shell displays it. The host sends the task key to Frame. Frame opens the current task details. If the task is gone, it opens the list with a message.
4. Press Back from details to follow the navigation history. The model updates on confirmed shell events. A reminder can be scheduled successfully even if the shell never displays it.

**Check.** Changing the time leaves one pending reminder. An old notification opens the current task or, after deletion, the list. If the device was off, the list reports only what the host confirmed about delivery. [Reminder in Windows Phone SDK](https://learn.microsoft.com/en-us/previous-versions/hh203244(v=vs.110)) · [Scheduled notifications, page 368](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=368) · [Scheduling and cancellation in Windows](https://learn.microsoft.com/en-us/windows/apps/develop/notifications/app-notifications/app-notifications-scheduled)

## 34. Keyboard commands and scope

1. Save the active document from the command bar, the menu, or Ctrl+S. Each method resolves the active document key and checks the same command availability rules.
2. Switch tabs. Editor shortcuts now target the new document. Text editing shortcuts and list commands apply within the area that has focus.
3. Narrow the window. **Save** moves to the overflow menu. Ctrl+S still works in the editor. Alt shows access key hints for the current view. Choosing an access key opens a menu or runs a command.
4. Open a modal dialog. It takes focus and handles its own commands until it closes. Focus then returns to the trigger. Editor shortcuts apply to the active document again.

**Check.** Ctrl+S and the menu save the same document before and after a resize. After a tab switch, the old document receives no command. A shortcut for an unavailable action leaves data unchanged. Escape hides access key hints and restores normal input. [Keyboard accelerators](https://learn.microsoft.com/en-us/windows/apps/develop/input/keyboard-accelerators) · [Access keys](https://learn.microsoft.com/en-us/windows/apps/develop/input/access-keys) · [Commanding in Windows apps](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/commanding)

## 35. Splash screen and first working screen

Phone Store apps used a brief splash screen during startup. Back skipped temporary loading pages. The Windows App SDK distinguishes launch, file, and protocol activation. This flow routes all three through the same entry point. [Splash screen and Back in Phone Store apps](https://web.archive.org/web/20141012014027id_/http://msdn.microsoft.com:80/en-us/library/windows/apps/dn596109.aspx) · [Rich activation with the app lifecycle API](https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/applifecycle/applifecycle-rich-activation)

1. Start the app from a cold state. The host receives the activation parameters and shows the splash screen while it prepares the window. The router uses the parameters, saved state, or default destination to choose the first page.
2. Open the selected page in Frame as soon as the shell is ready. It replaces the system splash screen. If data is still loading, the page shows progress in the affected area and keeps navigation available.
3. Handle an unavailable item on that page. Explain what happened and offer a way back to its section. If the user leaves before loading finishes, a late response cannot reopen the page.

**Check.** A normal launch opens the start page. A link opens its destination. A slow network leaves navigation usable. Back follows page history and skips the splash screen. On error, offer a way out and a retry where possible. [Suspension and restoration](#15-suspension-restoration-and-environment-changes)

## 36. Select, paste, and undo in the editor

1. Select text in a note by touch. Drag the handles to adjust the range. Mouse and keyboard input change the same selection. The context menu targets the selection. The editor keeps the range while the menu has focus.
2. Choose **Copy** or press Ctrl+C to write the selection to the clipboard. **Cut** removes editable text only after a successful write and only if the text version still matches. In read-only mode, users can copy content when permitted.
3. Choose **Paste** or press Ctrl+V. The editor records the document, text version, and range before it reads the clipboard. It inserts supported content only if all three still match. A change to any of them invalidates the result.
4. Undo a cut or paste. Each successful operation adds one undo step. Undo restores the previous text and selection or caret. Closing the menu returns focus to the editor.

**Check.** Menu commands and shortcuts give the same result. Read-only mode offers only permitted commands. Unsupported formats leave text intact. Ctrl+Z restores text replaced by a paste. Switching documents during a delayed clipboard read leaves both documents unchanged. [Clipboard commands, page 300](https://tilsgee.github.io/DesignGuidelinesArchive/uwp8.1.pdf#page=300) · [Copy and paste in WinUI](https://learn.microsoft.com/en-us/windows/apps/develop/communication/copy-and-paste)

## 37. Ink annotations and input changes

1. Enable annotations in the document viewer. The toolbar shows the active tool and settings. The pen draws a stroke. A finger scrolls the document unless the user explicitly enables finger drawing.
2. Draw a stroke. The app captures the page, pointer, and tool settings at the start. Releasing the pointer saves one stroke. Losing pointer capture cancels an unfinished stroke. After zoom or rotation, saved strokes stay aligned with the page content.
3. Use the keyboard to change tools or undo the last completed stroke. Selecting an annotation in the list opens its location in the document. Assistive technology can read the annotation label.
4. Leave annotation mode. Focus returns to the annotation button. Saved annotations remain part of the document when it reopens.

**Check.** A pen stroke draws and a finger swipe scrolls by default. Losing capture preserves previous annotations. Undo removes one completed stroke. Switching input devices preserves the page, annotation, and selected tool. [Input and feedback patterns](https://web.archive.org/web/20140501004253id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/dn456349.aspx) · [Inking controls for WinUI apps](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/ink-controls)

## 38. Select from a list in a form

1. Open a list in reminder settings. The collapsed field shows the applied value. In the Toolkit profile, a single-selection list with five options opens inline by default. Six options open a separate page. If the list is empty, the field reports that no options are available.
2. Move through options with the arrow keys. A tap or Enter confirms one value and closes the list. Escape or Back keeps the previous value and returns focus to the field.
3. Open **Repeat Days**. The full-screen list uses checkboxes to edit a temporary set. Confirmation updates the form draft and summary label. Cancel keeps the previous set. The reminder changes only when the user saves the form.
4. Refresh the options while the list is open. The form tracks the selection by key and checks each key on confirmation. If an option disappears, the form explains that it is unavailable and offers another choice.

**Check.** Five and six options use different views with the same confirmation behavior. Back returns to the same field in both views. Previewing and checking options leave the draft unchanged until confirmation. A locale change updates labels and day order while preserving the selected days. [ListPicker in Toolkit](components.md#listpicker-in-a-form) · [Combo box and list box](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/combo-box)

## 39. Group checkbox and visual states

1. Select one item in the **For offline** collection. The group checkbox shows a mixed state. The group heading can have keyboard focus at the same time. Assistive technology receives the group name and selection state.
2. Press Space on the heading or activate its checkbox to select all available records in the group. The template updates the checkboxes. The bar receives one set of keys. Activating a fully selected group clears its selection. Adding or removing a row recalculates the state from the available keys.
3. Select **Download**. The command captures the selected keys. The group row and command show progress. Narrowing the window moves the command to the menu and preserves its state and selection. Once the total size is known, the same indicator shows determinate progress.
4. Change the theme or disable animations. The operation records its result independently of the visual transition. The final checkbox state, focus, and available actions stay the same. If the original item disappears, focus returns to the visible area of the collection.

**Check.** A partial selection gives a mixed state. Focus and width changes preserve selected keys. Keyboard and touch select the same set. Two quick presses on **Download** start one operation. Normal and reduced motion give the same result. [Check boxes in MSDN](https://web.archive.org/web/20140413013344id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/design/hh700393.aspx) · [Visual states of WinUI](components.md#visual-states-and-winui-templates)

## 40. Close and transfer document tabs

1. Open two documents in adjacent tabs. Arrow keys move focus along the tab strip. Enter or Space activates the focused tab. Ctrl+Tab switches documents immediately. Each document keeps its draft and position.
2. Request closure with the tab’s close button or Ctrl+F4 for the active tab. For an unsaved draft, the window offers **Save**, **Discard**, or **Stay**. A save error leaves the tab open with its data intact. Closing the active tab selects the nearest remaining tab. Closing the last tab in the main window shows the start view.
3. Drag a tab out of the window. TabView requests a new window. When ready, it receives the existing session, including the draft and history. If creation fails, the original window keeps the tab. A close request waits for the transfer to finish. The final owner handles it once.
4. Drag the tab over another tab strip. The receiving window checks the insertion point. On acceptance, it inserts the tab there and the empty temporary window closes. On rejection, the current owner keeps the tab. Activation restores focus to the content in the receiving window.

**Check.** Closing a neighboring tab keeps the active document in place. Canceling a close keeps the draft. After transfer to a new window or back to an existing one, exactly one window owns the session. Its history and draft remain intact. [Tab view in Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/tab-view) · [Document tab contract](components.md#document-tabs-with-tabview)

## 41. Preview and save a setting with a slider

1. Open image settings. The form loads the saved brightness. A horizontal Slider and a numeric field edit the same value on a vertically scrolling page. Both have visible labels, the same range, and the same unit.
2. Move the Slider. The draft, value label, and local preview update together. Scrolling the page preserves brightness. An interrupted gesture restores the value from the start of the gesture.
3. Type in the numeric field. It accepts partial input. Confirming a valid number updates the Slider and preview. Invalid input leaves the last valid draft in the preview. An error beside the field states the allowed range.
4. Save the form to apply the draft. Canceling on exit restores the saved settings and preview. If saving fails, the form keeps the draft available for retry.

**Check.** Touch, keyboard, and numeric input produce the same valid value. Both endpoints are valid. Vertical scrolling preserves brightness. Invalid input keeps the last valid number. An interrupted gesture restores its starting value. [Guidelines for sliders](https://web.archive.org/web/20140408235721/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh465473.aspx) · [Text input](https://web.archive.org/web/20140411233715/http://msdn.microsoft.com/en-us/library/windowsphone/design/hh750315.aspx)

## End-to-end checks for future implementation

| Conditions | Invariant |
| --- | --- |
| Repeated commands, Back, or interrupted animation | Each action produces one confirmed change. Temporary controls stay consistent with the route. |
| A response arrives after a page, section, or account change | The app applies the result only if it matches the current context. |
| Resize, right-to-left layout, text scaling, or a theme change | The same item and valid actions remain available. Anchors and reading order stay intact. |
| A virtualized collection removes or reorders items | The view returns to the item by key or to the nearest meaningful anchor. |
| Keyboard, screen reader, or reduced motion | Users can complete critical tasks. Assistive technology can identify the state and result. |
| The system lacks pinning, notification, or file picker support | The host reports its capabilities. The UI shows the actual outcome. |

### Historical Windows Phone profile checks

| 2014 certification section | Required behavior |
| --- | --- |
| 5.1.3 Response | If an operation made the device appear unresponsive for more than three seconds, the app had to show a visible indicator. The verification steps also required a way to cancel the operation. |
| 5.2.1 to 5.2.3 Start and re-entry | The first screen or splash screen had to appear within five seconds. The app had to accept input within twenty seconds. The same limits applied after closing and reopening the app and on reactivation after process termination. |
| 5.2.4 Back | Back closed a dialog or context menu and returned to the screen. On a nested page, it returned to the previous history entry. On the first page, it exited the app, with optional confirmation. |
| 5.3.1 to 5.3.3 System interruptions | Calls and messages had to remain available. After a call, the app returned to the foreground and resumed work. After opening a message, the user could return with Back. |
| 5.5.2 Themes | Text and graphics had to remain legible in light and dark themes, including in embedded web content. |

[Technical certification requirements for Windows Phone, April 14, 2014](https://web.archive.org/web/20140424024354id_/http://msdn.microsoft.com:80/en-us/library/windowsphone/develop/hh184840(v=vs.105).aspx)
