const newPostBtn = document.getElementById("newPostBtn");
const postPopup = document.getElementById("postPopup");
const closeModal = document.getElementById("closeModal");
const submitPost = document.getElementById("submitPost");
const postTitleInput = document.getElementById("postTitle");
const postTextInput = document.getElementById("postText");
const savedPlacesBtn = document.getElementById("savedPlacesBtn");
const savedPlacesPopup = document.getElementById("savedPlacesPopup");
const closeSavedPlaces = document.getElementById("closeSavedPlaces");
const savedPlacesList = document.getElementById("savedPlacesList");
const textarea = document.querySelector("textarea");

// Open modal
newPostBtn.addEventListener("click", () => {
  postPopup.classList.remove("hidden");
});

// Close modal
closeModal.addEventListener("click", () => {
  postPopup.classList.add("hidden");
  clearPostForm();
});

// Handle new post creation
submitPost.addEventListener("click", () => {
  const title = postTitleInput.value.trim();
  const subtitle = postSubtitleInput.value.trim();
  const text = postTextInput.value.trim();

  if (!title || !text) {
    alert("Please enter at least a title and question.");
    return;
  }

  // Create post DOM structure
  const postDiv = document.createElement("div");
  postDiv.classList.add("post");

  const postTitle = document.createElement("h3");
  postTitle.textContent = title;

  const postSubtitle = document.createElement("h4");
  postSubtitle.textContent = subtitle;
  postSubtitle.style.fontWeight = "normal";
  postSubtitle.style.color = "#555";

  const postText = document.createElement("p");
  postText.textContent = text;

  const replyButton = document.createElement("button");
  replyButton.textContent = "Reply";

  const bookmarkButton = document.createElement("button");
  bookmarkButton.textContent = "Bookmark";

  postDiv.appendChild(postTitle);
  if (subtitle) postDiv.appendChild(postSubtitle);
  postDiv.appendChild(postText);
  postDiv.appendChild(replyButton);
  postDiv.appendChild(bookmarkButton);

  // Add new post to forum
  document.getElementById("posts").appendChild(postDiv);

  // Close and reset modal
  postPopup.classList.add("hidden");
  clearPostForm();
});

// Helper: clear form
function clearPostForm() {
  postTitleInput.value = "";
  postSubtitleInput.value = "";
  postTextInput.value = "";
}

// Open Saved Places popup
savedPlacesBtn.addEventListener("click", () => {
    savedPlacesPopup.classList.remove("hidden");
  });
  
  // Close Saved Places popup
  closeSavedPlaces.addEventListener("click", () => {
    savedPlacesPopup.classList.add("hidden");
  });
  
  // Handle place selection and insert into textarea
  savedPlacesList.addEventListener("click", (e) => {
    if (e.target.classList.contains("saved-place")) {
      const placeName = e.target.textContent;
      textarea.value += `${placeName}\n`;
      savedPlacesPopup.classList.add("hidden");
    }
  });