package com.learning.statistiqueservice.web;

import com.learning.statistiqueservice.dto.VideoDTO;
import com.learning.statistiqueservice.service.YouTubeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/api/videos")
@RequiredArgsConstructor
public class YouTubeController {

    private final YouTubeService youTubeService;

    @GetMapping("/search")
    public Flux<VideoDTO> searchVideos(@RequestParam String query) {
        return youTubeService.searchVideos(query);
    }
}
