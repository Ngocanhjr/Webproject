import axios from "axios";

export const SHARED_BLOGS_UPDATED_EVENT = "shared-blogs-updated";

export function getCurrentUserId() {
  return String(localStorage.getItem("userId") || "").replaceAll('"', "");
}

export async function fetchSharedBlogs(userId = getCurrentUserId()) {
  if (!userId) {
    return [];
  }

  const response = await axios.get(
    `http://localhost:8080/api/v1/users/${userId}/shared-blogs`
  );

  return Array.isArray(response.data) ? response.data : [];
}

export async function fetchSharedBlogIds(userId = getCurrentUserId()) {
  const sharedBlogs = await fetchSharedBlogs(userId);
  return new Set(sharedBlogs.map((post) => post.blogId));
}

export function emitSharedBlogsUpdated(detail) {
  window.dispatchEvent(
    new CustomEvent(SHARED_BLOGS_UPDATED_EVENT, {
      detail,
    })
  );
}

export function subscribeToSharedBlogsUpdated(handler) {
  const listener = (event) => handler(event.detail);
  window.addEventListener(SHARED_BLOGS_UPDATED_EVENT, listener);

  return () => {
    window.removeEventListener(SHARED_BLOGS_UPDATED_EVENT, listener);
  };
}
