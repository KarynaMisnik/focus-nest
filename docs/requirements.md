# FocusNest — MVP Requirements

## 1. Project Overview

FocusNest is a customizable, browser-based focus environment designed to combine productivity tools with a personalized atmosphere.

The application provides a temporary workspace rather than a permanent task management system.

## 2. Core Principles

- No registration or authentication.
- No backend or database required.
- Modular widget-based architecture.
- Temporary work sessions.
- Persistent environment customization.
- Desktop-first design.
- Free and open-source application.

## 3. Workspace

The application opens directly into a preconfigured workspace that demonstrates available features.

Users can customize the workspace by adding, removing and repositioning widgets.

No mandatory session duration or explicit session start is required.

## 4. Widgets

The initial widget collection includes:

- **To-do list:** Add, edit, complete and delete temporary tasks.
- **Pomodoro timer:** Manage focus and break intervals.
- **Clock:** Display current local time.
- **Radio:** Play and pause audio, select stations and adjust volume.
- **Decorations:** Place visual objects within the workspace.

Each widget operates independently.

## 5. Widget Management

Users can:

- Add widgets through a widget selection menu.
- Remove unwanted widgets.
- Reposition widgets using drag-and-drop.
- Restore the default workspace layout.

Resizing, advanced layering, snapping and widget locking may be introduced later.

## 6. Environment Customization

The workspace consists of independent visual layers:

- Outside window view.
- Room interior.
- Decorative objects.
- Functional widgets.
- Workspace controls.

Users can change the room interior and outside window view independently.

Initial visual assets should remain simple and can be improved progressively.

## 7. Data Persistence

### Persistent Data

Stored locally in the browser:

- Selected room interior.
- Selected window view.
- Enabled widgets.
- Widget positions.
- Selected decorations.

### Temporary Data

Reset when the work session ends by closing the page:

- To-do list items.
- Task completion status.
- Active timer state.
- Session progress.

## 8. Audio

The initial version should provide basic radio functionality using legally permitted audio sources.

Looping ambient sounds may be introduced if suitable audio assets are available.

Audio must not play automatically when the application opens.

## 9. Device Support

- Desktop and laptop: Primary target.
- Tablet: Secondary target.
- Mobile: Not an initial development priority.

## 10. Technology Stack

- React
- TypeScript
- Vite
- CSS
- Browser local storage
- GitHub Actions
- GitHub Pages

## 11. Asset Licensing

External visual and audio assets must have licenses permitting their intended use and redistribution.

Third-party asset sources, authors and licenses will be documented in `ASSET_CREDITS.md`.

## 12. Future Enhancements

- Animated decorations.
- Animated weather effects.
- Interactive lighting.
- Advanced widget positioning.
- Widget resizing.
- Custom background uploads.
- Multiple ambient sound channels.
- Community feature requests and voting.
- Mobile workspace support.

## 13. Development Approach

FocusNest will be developed incrementally, prioritizing functional components before advanced visual design.

New features should build upon the existing architecture without introducing unnecessary complexity.
