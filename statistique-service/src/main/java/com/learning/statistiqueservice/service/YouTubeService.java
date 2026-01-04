package com.learning.statistiqueservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.learning.statistiqueservice.dto.VideoDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class YouTubeService {

    private final WebClient webClient;

    @Value("${youtube.api.key}")
    private String apiKey;

    @Value("${youtube.api.url}")
    private String apiUrl;

    public Flux<VideoDTO> searchVideos(String query) {
        return webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .scheme("https")
                        .host("www.googleapis.com")
                        .path("/youtube/v3/search")
                        .queryParam("part", "snippet")
                        .queryParam("q", query)
                        .queryParam("key", apiKey)
                        .queryParam("type", "video")
                        .queryParam("maxResults", 5)
                        .build())
                .retrieve()
                .bodyToMono(JsonNode.class)
                .flatMapMany(jsonNode -> {
                    List<VideoDTO> videos = new ArrayList<>();
                    JsonNode items = jsonNode.get("items");
                    if (items != null && items.isArray()) {
                        for (JsonNode item : items) {
                            String videoId = item.get("id").get("videoId").asText();
                            JsonNode snippet = item.get("snippet");
                            String title = snippet.get("title").asText();
                            String description = snippet.get("description").asText();
                            String thumbnailUrl = snippet.get("thumbnails").get("medium").get("url").asText();
                            videos.add(new VideoDTO(videoId, title, description, thumbnailUrl));
                        }
                    }
                    return Flux.fromIterable(videos);
                });
    }
}
