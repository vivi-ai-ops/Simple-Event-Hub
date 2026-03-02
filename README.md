
Event Hub is a simple, browser‑based event manager that lets users create, view, edit, and delete events. All data is stored locally in the browser using localStorage, so events stay saved even after refreshing the page. The app includes image uploads, category selection, and a clean card‑based layout for browsing events.

Features
📝 Add New Events
Users can create events by entering:
- Event name
- Date
- Location
- Category (dropdown)
- Price (supports “Free” or numeric values)
- Description
- Optional image upload (stored as Base64)
-Each event card includes a heart button that toggles a “favorited” state. Favorites persist in localStorage.
- Edit loads the event back into the form for updating
- Delete removes the event from the page and from localStorage
- 
All events are saved in localStorage, including:
- Text fields
- Price
- Category
- Favorited state
- Uploaded image
- Events reload automatically when the page opens.

When the form is submitted:
- The app builds an event object
- Converts the uploaded image to Base64
- Saves the event to localStorage
- Renders a new event card at the top of the list

Each card displays:
- Header image
- Title
- Description
- Date & location
- Price
- Favorite button
- Edit/Delete buttons

When editing:
- The form is populated with the event’s data
- The submit button changes to “Update Event”
- The event keeps its original ID
