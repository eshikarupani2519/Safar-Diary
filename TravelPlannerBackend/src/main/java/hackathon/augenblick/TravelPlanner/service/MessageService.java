package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.Message;
import hackathon.augenblick.TravelPlanner.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {

    @Autowired
    private MessageRepository repository;

    public void save(Message message) {

        repository.saveMessage(message);
    }

    public List<Message> getMessagesByTrip(Long tripId) {

        return repository.getMessages(tripId);
    }
    public List<Message> getRecentMessages(Long tripId, int limit) {

        return repository.getRecentMessages(tripId, limit);
    }
}