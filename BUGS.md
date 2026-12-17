# Bugs and fixes

1. **Opening a section link scrolled back to the top.**  
   Loading `/#projects` (or any section hash) jumped to the hero because every page load called `window.scrollTo(0, 0)`.  
   **Fix:** Scroll to the top only when the resume view opens.

2. **Fast theme clicks could land on the wrong theme.**  
   Each click waited on its own timer, and a second click still read the old theme. A storage error could also leave the wipe overlay in place.  
   **Fix:** Keep one shared toggle, let a second click reverse the pending theme, and always remove the overlay. Theme still changes if local storage is blocked.

3. **Light mode left the browser chrome dark.**  
   `theme-color` stayed `#0d0d0d` after switching to light, including on the next visit.  
   **Fix:** Update the theme-color meta tag when the theme changes and when light mode is restored on load.

4. **The dock theme button was focusable while invisible, and showing it moved the dock.**  
   It stayed in the tab order at `opacity: 0`, and becoming visible made the dock jump. On a phone it also sat in the same row and could push the dock off screen.  
   **Fix:** Take it out of the tab order until scroll, and place it beside the dock on small screens and under the dock on desktop so the dock itself does not move.

5. **The dock highlight missed the real section.**  
   It compared `offsetTop` inside a positioned column with the window scroll position, and Contact often never became active at the bottom of the page.  
   **Fix:** Use the section’s position on screen, and select Contact only when a scrollable page is actually at the bottom.

6. **The command menu let the page scroll and leak keyboard focus.**  
   The page behind the menu still scrolled, Escape worked only from the search field, Tab could leave the dialog, and closing it after a jump could scroll back to the ⌘K button. The search field could still draw a focus line, and its 14px text zoomed the page on iPhone.  
   **Fix:** Lock background scroll, close on Escape from anywhere, keep Tab inside the dialog, and do not move focus back to the hero after a navigation. Remove the search outline and use 16px text.

7. **A logo upload could break the Experience section.**  
   A large image, a non-image file, blocked storage, or a corrupt saved image threw an error or left a broken preview.  
   **Fix:** Accept images only, shrink them before saving, catch storage failures, show a short message, and drop a preview that fails to load.

8. **Light mode hid or faded several controls.**  
   The white ⌘K and theme buttons sat on the white intro. The Contact button turned white-on-light on hover. The Present badge and form errors were pale, and Flask, GitHub, and Socket.IO dots were nearly white.  
   **Fix:** Use dark intro buttons, a dark Contact button, darker badge and error colors, and mid-gray dots that stay visible on both themes.

9. **Project cards with different links did not line up.**  
   Cards without a GitHub or live link were shorter at the bottom than cards with links.  
   **Fix:** Pin badges and actions to the bottom of every card and keep the action row the same height.

10. **A long contact message opened a broken email link.**  
    Very long mailto URLs are dropped by browsers, so the form looked sent but nothing opened.  
    **Fix:** Stop and ask for a shorter message when the link would be too long.

11. **The page could shift sideways.**  
    The desktop dock used `100vw`, which includes the scrollbar and can create a horizontal scroll.  
    **Fix:** Position the dock from the layout width and clip horizontal overflow on the page.

12. **Direct section links opened at the top of the portfolio.**
    On first load, the browser could not find a section target before React rendered it.

    **Fix:** Scroll to the requested section after the app renders, including when navigating browser history.

13. **Search previews still advertised the removed Deloitte role.**
    The page metadata retained the company in its title, description, and keywords.

    **Fix:** Align the metadata with the current portfolio content.

14. **The hero image emitted a React warning.**
    React 18 did not recognize the camel-case `fetchPriority` prop.

    **Fix:** Remove the unsupported priority prop.

15. **The music track downloaded before the visitor chose to play it.**
    Creating the audio element with `preload="auto"` could fetch the 7 MB track on every visit.

    **Fix:** Defer loading until the visitor starts playback.
