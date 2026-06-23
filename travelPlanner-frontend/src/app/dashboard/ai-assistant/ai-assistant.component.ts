import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { ChatService, Message } from './chat.service';
import { TeamsService } from 'src/app/services/teams.service';
import { TripService } from 'src/app/services/trip.service';

interface TeamMember {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-ai-assistant',
  templateUrl: './ai-assistant.component.html',
  styleUrls: ['./ai-assistant.component.css']
})
export class AiAssistantComponent implements OnInit, OnDestroy {
  // If tripId is passed externally, it uses it; otherwise falls back to your context example (8)
  @Input() currentTripId: number = 8; 
  
  userInput = "";
  messages: Message[] = [];
  members: TeamMember[] = [];

  constructor(
    private chatService: ChatService,
    private teamsService: TeamsService,
    private tripService: TripService
  ) {}

// Add trips array to your component class properties
trips: any[] = [];

// Inside your existing ngOnInit, make sure trips are saved to this variable:
ngOnInit(): void {
  this.tripService.getTrips().subscribe({
    next: (res) => {
      this.trips = res.body || res;
      if (this.trips.length > 0) {
        // Set fallback default if not already initialized
        if (!this.currentTripId) {
          this.currentTripId = this.trips[0].id;
        }
        this.loadTripTeamAndMessages();
      }
    },
    error: err => console.error(err)
  });
}

// Trigger tracking sequence whenever user changes selection choice
onTripChange() {
  this.chatService.disconnect(); // Terminate older active loop channel
  this.messages = [];            // Flush visual UI container clear
  this.loadTripTeamAndMessages(); // Reload accurate names and active messages
}

  ngOnDestroy(): void {
    this.chatService.disconnect();
  }

  loadTripTeamAndMessages() {
    // 1. Fetch current trip metadata to pinpoint the associated teamId context
    this.tripService.getTrips().subscribe({
      next: (res) => {
        const tripsList = res.body || res;
        const matchedTrip = tripsList.find((t: any) => t.id === this.currentTripId);
        
        if (matchedTrip && matchedTrip.teamId) {
          // 2. Load accurate team members for text replacement
          this.teamsService.getMembers(matchedTrip.teamId).subscribe({
            next: (teamRes: any) => {
              this.members = teamRes.body || teamRes;
              this.initializeChatContext();
            },
            error: err => {
              console.error(err);
              this.initializeChatContext();
            }
          });
        } else {
          this.initializeChatContext();
        }
      },
      error: err => console.error(err)
    });
  }

  initializeChatContext() {
    // 3. Load historical backup messages over HTTP
    this.chatService.getMessages(this.currentTripId).subscribe({
      next: (res: any) => {
        this.messages = res.body || res;
      },
      error: err => console.error(err)
    });

    // 4. Mount real-time message handler updates
    this.chatService.connect(this.currentTripId, (incomingMsg: Message) => {
      // Avoid creating duplicates if loopbacks hit both REST and WebSockets simultaneously
      const exists = this.messages.some(m => m.id === incomingMsg.id);
      if (!exists) {
        this.messages.push(incomingMsg);
      }
    });
  }

  sendMessage() {
  if (!this.userInput.trim()) return;

  const msgPayload: Message = {
    tripId: this.currentTripId, // Explicitly matched structural attribute
    message: this.userInput,
    userId: 0, // Injected cleanly by backend Authentication layers via UserRepository lookup
    teamId: 0
  };

  // Fixed: Correctly parsing currentTripId as the first parameter matching the chat service definition
  this.chatService.sendMessage(this.currentTripId, msgPayload).subscribe({
    next: () => {
      this.userInput = ""; 
      this.loadTripTeamAndMessages();// Clear input panel on validation execution success
    },
    error: (err:any) => {
      console.error('Error dispatching message packet:', err);
    }
  });
}

  getMemberName(userId: number): string {
    if (userId === 13) return 'Safar AI';
    const match = this.members.find(m => m.id === userId);
    return match ? match.name : `User ${userId}`;
  }

  /**
   * Loophole fix logic parser: Iterates through loaded users and 
   * replaces string expressions like 'User 11' with real names inside messages.
   */
  parseBotResponse(rawText: string): string {
    if (!rawText) return '';
    let parsedText = rawText;

    // Replace explicit "User 13" context occurrences with assistant name
    parsedText = parsedText.replace(/User 13/gi, 'Safar AI');

    // Dynamically look up and replace alternate User IDs found in text blocks
    this.members.forEach(member => {
      const matchRegex = new RegExp(`User ${member.id}`, 'gi');
      parsedText = parsedText.replace(matchRegex, member.name);
    });

    return parsedText;
  }
}