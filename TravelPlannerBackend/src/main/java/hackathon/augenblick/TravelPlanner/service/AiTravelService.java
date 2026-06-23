package hackathon.augenblick.TravelPlanner.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class AiTravelService {

    private final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    @Value("${gemini.api.key}")
    private String API_KEY;

    public String getSuggestion(String chatMessage) {

        RestTemplate restTemplate = new RestTemplate();

        Map<String, Object> body = new HashMap<>();

        Map<String, Object> part = new HashMap<>();

        part.put(
                "text",
                """
                You are a travel planning assistant inside a group chat.
                
                %s
                """.formatted(chatMessage)
        );

        Map<String, Object> content = new HashMap<>();

        content.put(
                "parts",
                List.of(part)
        );

        body.put(
                "contents",
                List.of(content)
        );

        HttpHeaders headers = new HttpHeaders();

        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(body, headers);

        String url = API_URL + "?key=" + API_KEY;

        Map response =
                restTemplate.postForObject(
                        url,
                        request,
                        Map.class
                );

        List candidates =
                (List) response.get("candidates");

        if (candidates == null || candidates.isEmpty()) {
            return "Sorry, I couldn't generate a response.";
        }

        Map firstCandidate =
                (Map) candidates.get(0);

        Map contentResponse =
                (Map) firstCandidate.get("content");

        List parts =
                (List) contentResponse.get("parts");

        if (parts == null || parts.isEmpty()) {
            return "Sorry, I couldn't generate a response.";
        }

        Map firstPart =
                (Map) parts.get(0);

        return firstPart.get("text").toString();
    }
}