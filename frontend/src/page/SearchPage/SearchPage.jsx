import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Search, X } from "lucide-react";
import style from "./SearchPage.module.css";

const PEOPLE_SUGGESTION_LIMIT = 4;
const SEARCH_API_URL = "http://localhost:8080/api/v1/search";
const EMPTY_SEARCH_RESULT = {
  users: [],
  posts: [],
};

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function getPostPreview(content) {
  const safeContent = String(content || "").trim();
  if (safeContent.length <= 120) {
    return safeContent;
  }
  return `${safeContent.slice(0, 120)}...`;
}

function normalizeSearchResponse(payload) {
  return {
    users: Array.isArray(payload?.users) ? payload.users : [],
    posts: Array.isArray(payload?.posts) ? payload.posts : [],
  };
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [suggestions, setSuggestions] = useState(EMPTY_SEARCH_RESULT);
  const [searchResults, setSearchResults] = useState(EMPTY_SEARCH_RESULT);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState(false);
  const [isResultsLoading, setIsResultsLoading] = useState(false);
  const latestResultsRequestRef = useRef(0);

  const normalizedQuery = useMemo(() => normalizeText(query), [query]);
  const normalizedSubmittedQuery = useMemo(
    () => normalizeText(submittedQuery),
    [submittedQuery]
  );

  const fetchSearch = async (searchValue, limit) => {
    const response = await axios.get(SEARCH_API_URL, {
      params: {
        q: searchValue,
        ...(limit ? { limit } : {}),
      },
    });

    return normalizeSearchResponse(response.data);
  };

  useEffect(() => {
    if (!normalizedQuery) {
      setSuggestions(EMPTY_SEARCH_RESULT);
      setIsSuggestionsLoading(false);
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(async () => {
      try {
        setIsSuggestionsLoading(true);
        const nextSuggestions = await fetchSearch(
          query.trim(),
          PEOPLE_SUGGESTION_LIMIT
        );

        if (!cancelled) {
          setSuggestions(nextSuggestions);
        }
      } catch (error) {
        console.error("Cannot load search suggestions:", error);
        if (!cancelled) {
          setSuggestions(EMPTY_SEARCH_RESULT);
        }
      } finally {
        if (!cancelled) {
          setIsSuggestionsLoading(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [normalizedQuery, query]);

  const peopleSuggestions = suggestions.users;
  const postSuggestions = suggestions.posts;
  const searchedPeopleResults = searchResults.users;
  const searchedPostResults = searchResults.posts;

  const showSuggestions = Boolean(normalizedQuery) && isInputFocused;
  const showInitialEmptyState = !normalizedQuery && !normalizedSubmittedQuery;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const safeQuery = query.trim();

    if (!safeQuery) {
      handleClear();
      return;
    }

    setSubmittedQuery(safeQuery);
    setIsInputFocused(false);

    const requestId = latestResultsRequestRef.current + 1;
    latestResultsRequestRef.current = requestId;

    try {
      setIsResultsLoading(true);
      const nextResults = await fetchSearch(safeQuery);

      if (requestId === latestResultsRequestRef.current) {
        setSearchResults(nextResults);
      }
    } catch (error) {
      console.error("Cannot load search results:", error);
      if (requestId === latestResultsRequestRef.current) {
        setSearchResults(EMPTY_SEARCH_RESULT);
      }
      toast.error("Không thể tải kết quả tìm kiếm");
    } finally {
      if (requestId === latestResultsRequestRef.current) {
        setIsResultsLoading(false);
      }
    }
  };

  const handleClear = () => {
    setQuery("");
    setSubmittedQuery("");
    setSuggestions(EMPTY_SEARCH_RESULT);
    setSearchResults(EMPTY_SEARCH_RESULT);
    setIsInputFocused(false);
    setIsSuggestionsLoading(false);
    setIsResultsLoading(false);
    latestResultsRequestRef.current += 1;
  };

  const handleOpenProfile = (userId) => {
    navigate(`/search/user/${userId}`);
  };

  const handleOpenPost = (postId) => {
    navigate(`/search/post/${postId}`);
  };

  return (
    <div className={style.searchPage}>
      <div className={style.header}>
        <h1>Search</h1>
      </div>

      <form className={style.searchForm} onSubmit={handleSubmit}>
        <div className={style.searchInputWrapper}>
          <Search size={18} className={style.searchIcon} />
          <input
            type="text"
            value={query}
            placeholder="Tìm kiếm"
            className={style.searchInput}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
          />
          {query && (
            <button
              type="button"
              className={style.clearButton}
              onClick={handleClear}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </form>

      <div className={style.body}>
        {showSuggestions ? (
          isSuggestionsLoading ? (
            <div className={style.stateBox}>Đang tải gợi ý tìm kiếm...</div>
          ) : (
            <div className={style.suggestionsPanel}>
              <SearchSection
                title="People"
                count={peopleSuggestions.length}
                emptyMessage="Không có gợi ý người dùng phù hợp."
              >
                {peopleSuggestions.map((user) => (
                  <button
                    type="button"
                    key={user.id}
                    className={style.resultItem}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleOpenProfile(user.id)}
                  >
                    <img
                      src={user.userAvatarUrl || "/default-avatar.png"}
                      alt={user.username || user.fullname || "User avatar"}
                      className={style.avatar}
                    />
                    <div className={style.resultTextGroup}>
                      <strong>{user.fullname || user.username || "Unknown user"}</strong>
                      <span>@{user.username || "unknown"}</span>
                    </div>
                  </button>
                ))}
              </SearchSection>

              <SearchSection
                title="Posts"
                count={postSuggestions.length}
                emptyMessage="Không có gợi ý bài đăng phù hợp."
              >
                {postSuggestions.map((post) => (
                  <button
                    type="button"
                    key={post.id}
                    className={style.resultItem}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleOpenPost(post.id)}
                  >
                    <img
                      src={
                        post.imageContentUrls?.[0] ||
                        post.userAvatarUrl ||
                        "/default-avatar.png"
                      }
                      alt={post.content || "Post preview"}
                      className={style.previewImage}
                    />
                    <div className={style.resultTextGroup}>
                      <strong>{post.username ? `@${post.username}` : "Unknown user"}</strong>
                      <span>{getPostPreview(post.content)}</span>
                    </div>
                  </button>
                ))}
              </SearchSection>
            </div>
          )
        ) : showInitialEmptyState ? (
          <div className={style.emptyArea}>
            <p className={style.emptyTitle}>Chưa có nội dung tìm kiếm.</p>
            <span className={style.emptySubtitle}>
              Nhập tên người dùng hoặc nội dung bài đăng để nhận gợi ý.
            </span>
          </div>
        ) : isResultsLoading ? (
          <div className={style.stateBox}>Đang tải kết quả tìm kiếm...</div>
        ) : (
          <div className={style.resultsPanel}>
            <div className={style.resultSummary}>
              Kết quả cho từ khóa <strong>"{submittedQuery}"</strong>
            </div>

            <SearchSection
              title="People"
              count={searchedPeopleResults.length}
              emptyMessage="Không tìm thấy người dùng phù hợp."
            >
              {searchedPeopleResults.map((user) => (
                <button
                  type="button"
                  key={user.id}
                  className={style.resultItem}
                  onClick={() => handleOpenProfile(user.id)}
                >
                  <img
                    src={user.userAvatarUrl || "/default-avatar.png"}
                    alt={user.username || user.fullname || "User avatar"}
                    className={style.avatar}
                  />
                  <div className={style.resultTextGroup}>
                    <strong>{user.fullname || user.username || "Unknown user"}</strong>
                    <span>@{user.username || "unknown"}</span>
                  </div>
                </button>
              ))}
            </SearchSection>

            <SearchSection
              title="Posts"
              count={searchedPostResults.length}
              emptyMessage="Không tìm thấy bài đăng phù hợp."
            >
              {searchedPostResults.map((post) => (
                <button
                  type="button"
                  key={post.id}
                  className={style.resultItem}
                  onClick={() => handleOpenPost(post.id)}
                >
                  <img
                    src={
                      post.imageContentUrls?.[0] ||
                      post.userAvatarUrl ||
                      "/default-avatar.png"
                    }
                    alt={post.content || "Post preview"}
                    className={style.previewImage}
                  />
                  <div className={style.resultTextGroup}>
                    <strong>{post.username ? `@${post.username}` : "Unknown user"}</strong>
                    <span>{getPostPreview(post.content)}</span>
                  </div>
                </button>
              ))}
            </SearchSection>
          </div>
        )}
      </div>
    </div>
  );
}

function SearchSection({ title, count, children, emptyMessage }) {
  const hasContent = Array.isArray(children)
    ? children.length > 0
    : Boolean(children);

  return (
    <section className={style.section}>
      <div className={style.sectionHeader}>
        <h2>{title}</h2>
        <span>{count}</span>
      </div>

      {hasContent ? children : <div className={style.emptySection}>{emptyMessage}</div>}
    </section>
  );
}
