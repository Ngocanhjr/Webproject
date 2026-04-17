package ctu.edu.blogAPI.controller;

import ctu.edu.blogAPI.dto.response.SearchResponse;
import ctu.edu.blogAPI.service.SearchService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequestMapping("/api/v1/search")
public class SearchController {
    SearchService searchService;

    @GetMapping
    SearchResponse search(
            @RequestParam("q") String query,
            @RequestParam(value = "limit", required = false) Integer limit) {
        return searchService.search(query, limit);
    }
}
