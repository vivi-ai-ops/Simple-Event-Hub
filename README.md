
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
🖼️ Image Upload
Events can include an uploaded image.
- The image is converted to Base64
- Saved in localStorage
- Displayed as the header image of the event card
❤️ Favorite Events
Each event card includes a heart button that toggles a “favorited” state.
Favorites persist in localStorage.
✏️ Edit & Delete
- Edit loads the event back into the form for updating
- Delete removes the event from the page and from localStorage
💾 Local Storage Persistence
All events are saved in localStorage, including:
- Text fields
- Price
- Category
- Favorited state
- Uploaded image
Events reload automatically when the page opens.

How It Works
Event Creation
When the form is submitted:
- The app builds an event object
- Converts the uploaded image to Base64
- Saves the event to localStorage
- Renders a new event card at the top of the list
Event Cards
Each card displays:
- Header image
- Title
- Description
- Date & location
- Price
- Favorite button
- Edit/Delete buttons
Editing
When editing:
- The form is populated with the event’s data
- The submit button changes to “Update Event”
- The event keeps its original ID
