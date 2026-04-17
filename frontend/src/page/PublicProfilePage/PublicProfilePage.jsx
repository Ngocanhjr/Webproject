import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import style from "./PublicProfilePage.module.css";
import CommentPopup from "../../Components/Comment/CommentPopup.jsx";
import {
  emitSharedBlogsUpdated,
  fetchSharedBlogIds,
  getCurrentUserId,
  subscribeToSharedBlogsUpdated,
} from "@/lib/shared-blogs";

export default function PublicProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isCommentPopupOpen, setIsCommentPopupOpen] = useState(false);
  const currentUserId = getCurrentUserId();

  const isSearchMode = useMemo(
    () => location.pathname.startsWith("/search/"),
    [location.pathname]
  );

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const [userResponse, postsResponse, sharedBlogIds] = await Promise.all([
          axios.get(`http://localhost:8080/api/v1/users/${userId}`),
          axios.get(`http://localhost:8080/api/v1/blogs/${userId}/blogs`),
          fetchSharedBlogIds(currentUserId),
        ]);

        setUser(userResponse.data || null);
        setPosts(
          Array.isArray(postsResponse.data)
            ? postsResponse.data.map((post) => ({
                ...post,
                liked:
                  Array.isArray(post.likedUserIds) && currentUserId
                    ? post.likedUserIds.includes(currentUserId)
                    : false,
                shared: sharedBlogIds.has(post.id),
                likesCount: post.likesCount || 0,
                commentsCount: post.commentsCount || 0,
                sharesCount: post.sharesCount || 0,
              }))
            : []
        );
      } catch (error) {
        console.error("Cannot load public profile:", error);
        toast.error("Không thể tải trang cá nhân");
        setUser(null);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProfile();
    }
  }, [userId, currentUserId]);

  useEffect(() => {
    return subscribeToSharedBlogsUpdated((detail) => {
      if (!detail?.blogId) {
        return;
      }

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === detail.blogId
            ? {
                ...post,
                shared: detail.shared,
                sharesCount:
                  typeof detail.sharesCount === "number"
                    ? detail.sharesCount
                    : post.sharesCount,
              }
            : post
        )
      );
    });
  }, []);

  const handleBack = () => {
    if (isSearchMode) {
      navigate("/search");
      return;
    }

    navigate(-1);
  };

  const handleCommentAdded = (postId, nextCommentsCount) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              commentsCount:
                typeof nextCommentsCount === "number"
                  ? nextCommentsCount
                  : (post.commentsCount || 0) + 1,
            }
          : post
      )
    );
  };

  const handleAction = async (postId, type) => {
    if (type === "COMMENT") {
      setSelectedPostId(postId);
      setIsCommentPopupOpen(true);
      return;
    }

    if (!currentUserId) {
      toast.error("Please sign in to interact with posts.");
      return;
    }

    if (type === "LIKE") {
      try {
        const response = await axios.post(
          `http://localhost:8080/api/v1/blogs/${postId}/like`,
          {
            userId: currentUserId,
          }
        );

        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  liked: !!response.data?.liked,
                  likesCount:
                    typeof response.data?.likesCount === "number"
                      ? response.data.likesCount
                      : post.likesCount,
                }
              : post
          )
        );
      } catch (error) {
        console.error("Error liking post:", error);
        toast.error(
          error?.response?.data?.message ||
            error?.response?.data ||
            "Failed to like post."
        );
      }
      return;
    }

    if (type === "SHARE") {
      try {
        const response = await axios.post(
          `http://localhost:8080/api/v1/blogs/${postId}/share`,
          { userId: currentUserId }
        );

        const nextSharesCount = response?.data?.sharesCount;

        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  shared: true,
                  sharesCount:
                    typeof nextSharesCount === "number"
                      ? nextSharesCount
                      : (post.sharesCount || 0) + 1,
                }
              : post
          )
        );

        emitSharedBlogsUpdated({
          blogId: postId,
          shared: true,
          sharesCount:
            typeof nextSharesCount === "number" ? nextSharesCount : undefined,
        });

        toast.success(response?.data?.message || "Chia sẻ bài viết thành công");
      } catch (error) {
        console.error("Error sharing post:", error);
        const alreadySharedMessage =
          error?.response?.data?.message || error?.response?.data || "";

        if (String(alreadySharedMessage).toLowerCase().includes("shared")) {
          setPosts((prevPosts) =>
            prevPosts.map((post) =>
              post.id === postId
                ? {
                    ...post,
                    shared: true,
                  }
                : post
            )
          );

          emitSharedBlogsUpdated({
            blogId: postId,
            shared: true,
          });
        }

        toast.error(alreadySharedMessage || "You have already shared it.");
      }
    }
  };

  if (loading) {
    return <div className={style.stateBox}>Đang tải trang cá nhân...</div>;
  }

  if (!user) {
    return <div className={style.stateBox}>Không tìm thấy người dùng.</div>;
  }

  return (
    <div className={style.page}>
      <div className={style.header}>
        <button
          type="button"
          className={style.backButton}
          onClick={handleBack}
        >
          <ArrowLeft size={18} />
        </button>
        <h1>Profile</h1>
      </div>

      <section className={style.profileCard}>
        <img
          src={user.userAvatarUrl || "/default-avatar.png"}
          alt={user.username || user.fullname || "User avatar"}
          className={style.avatar}
        />

        <div className={style.profileInfo}>
          <h2>{user.fullname || user.username || "Unknown user"}</h2>
          <span>@{user.username || "unknown"}</span>
          <p>{posts.length} public post{posts.length === 1 ? "" : "s"}</p>
        </div>
      </section>

      <section className={style.postsSection}>
        <div className={style.sectionTitle}>Bài đăng</div>

        {posts.length === 0 ? (
          <div className={style.emptyBox}>Người dùng này chưa có bài đăng công khai.</div>
        ) : (
          [...posts].reverse().map((post) => (
            <article key={post.id} className={style.postCard}>
              <div className={style.postHeader}>
                <img
                  src={post.userAvatarUrl || "/default-avatar.png"}
                  alt={post.username || "User avatar"}
                  className={style.postAvatar}
                />
                <div className={style.postMeta}>
                  <strong>{post.username ? `@${post.username}` : "Unknown user"}</strong>
                  <span>
                    {post.createdAt
                      ? new Date(post.createdAt).toLocaleString("vi-VN", {
                          hour12: false,
                        })
                      : ""}
                  </span>
                </div>
              </div>

              <div className={style.postContent}>{post.content}</div>

              {Array.isArray(post.imageContentUrls) &&
                post.imageContentUrls.map((url, index) => (
                  <img
                    key={`${post.id}-${index}`}
                    src={url}
                    alt={`Post ${index}`}
                    className={style.postImage}
                  />
                ))}

              <div className={style.postStats}>
                <button
                  type="button"
                  className={`${style.statusBtn} ${
                    post.liked ? style.statusBtnActive : ""
                  }`}
                  aria-label="Like"
                  onClick={() => handleAction(post.id, "LIKE")}
                >
                  <span className={`${style.statusIcon} ${style.likeStatusIcon}`} />
                </button>
                <span>{post.likesCount || 0}</span>

                <button
                  type="button"
                  className={style.statusBtn}
                  aria-label="Comment"
                  onClick={() => handleAction(post.id, "COMMENT")}
                >
                  <span className={`${style.statusIcon} ${style.commentStatusIcon}`} />
                </button>
                <span>{post.commentsCount || 0}</span>

                <button
                  type="button"
                  className={`${style.statusBtn} ${
                    post.shared ? style.statusBtnActive : ""
                  }`}
                  aria-label="Share"
                  onClick={() => handleAction(post.id, "SHARE")}
                >
                  <span className={`${style.statusIcon} ${style.shareStatusIcon}`} />
                </button>
                <span>{post.sharesCount || 0}</span>
              </div>
            </article>
          ))
        )}
      </section>

      {isCommentPopupOpen && (
        <CommentPopup
          postId={selectedPostId}
          onClose={() => {
            setIsCommentPopupOpen(false);
            setSelectedPostId(null);
          }}
          onCommentAdded={(nextCommentsCount) =>
            handleCommentAdded(selectedPostId, nextCommentsCount)
          }
        />
      )}
    </div>
  );
}
