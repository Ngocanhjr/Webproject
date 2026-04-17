package ctu.edu.blogAPI.service;

import ctu.edu.blogAPI.dto.BlogDTO;
import ctu.edu.blogAPI.dto.response.SearchResponse;
import ctu.edu.blogAPI.dto.response.UserResponse;
import ctu.edu.blogAPI.mapper.BlogsMapper;
import ctu.edu.blogAPI.mapper.UserMapper;
import ctu.edu.blogAPI.repository.BlogRepository;
import ctu.edu.blogAPI.repository.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class SearchService {
    int MAX_LIMIT = 50;

    UserRepository userRepository;
    BlogRepository blogRepository;
    UserMapper userMapper;
    BlogsMapper blogsMapper;

    public SearchResponse search(String keyword, Integer limit) {
        String normalizedKeyword = keyword != null ? keyword.trim() : "";
        if (normalizedKeyword.isEmpty()) {
            return SearchResponse.builder()
                    .users(List.of())
                    .posts(List.of())
                    .build();
        }

        Pageable pageable = resolvePageable(limit);

        List<UserResponse> users = userMapper.toResponsesList(
                userRepository.findByFullnameContainingIgnoreCaseOrUsernameContainingIgnoreCase(
                        normalizedKeyword,
                        normalizedKeyword,
                        pageable));

        List<BlogDTO> posts = blogRepository.findByPublishedTrueAndContentContainingIgnoreCase(
                        normalizedKeyword,
                        pageable)
                .stream()
                .map(blogsMapper::toBlogDTO)
                .toList();

        return SearchResponse.builder()
                .users(users)
                .posts(posts)
                .build();
    }

    private Pageable resolvePageable(Integer limit) {
        if (limit == null || limit <= 0) {
            return Pageable.unpaged();
        }

        return PageRequest.of(0, Math.min(limit, MAX_LIMIT));
    }
}
