package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
)

// Message represents the chat message structure
type Message struct {
	Text string `json:"text"`
}

// Response represents the chat response structure
type Response struct {
	Response string `json:"response"`
}

// GeminiRequest represents the request structure for Gemini API
type GeminiRequest struct {
	Contents []Content `json:"contents"`
}

type Content struct {
	Parts []Part `json:"parts"`
}

type Part struct {
	Text string `json:"text"`
}

// GeminiResponse represents the response structure from Gemini API
type GeminiResponse struct {
	Candidates []Candidate `json:"candidates"`
}

type Candidate struct {
	Content ContentResponse `json:"content"`
}

type ContentResponse struct {
	Parts []PartResponse `json:"parts"`
}

type PartResponse struct {
	Text string `json:"text"`
}

// ChatHandler handles the chat requests
func ChatHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var msg Message
	if err := json.NewDecoder(r.Body).Decode(&msg); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Use the provided API key
	apiKey := "AIzaSyC84RWSx8J-X3dOk323A7dJiwvcy2hZAdY"
	
	// Prepare the request to Gemini API with instructions for shorter responses
	prompt := fmt.Sprintf("STRICT RULE: Answer in maximum 20 words. You are CryptoMentor. Be extremely brief about trading/crypto. Question: %s", msg.Text)
	
	geminiReq := GeminiRequest{
		Contents: []Content{
			{
				Parts: []Part{
					{
						Text: prompt,
					},
				},
			},
		},
	}

	reqBody, err := json.Marshal(geminiReq)
	if err != nil {
		response := Response{Response: "Error preparing request."}
		json.NewEncoder(w).Encode(response)
		return
	}

	// Make request to Gemini API
	url := "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
	req, err := http.NewRequest("POST", url, bytes.NewBuffer(reqBody))
	if err != nil {
		response := Response{Response: "Error creating request."}
		json.NewEncoder(w).Encode(response)
		return
	}

	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-goog-api-key", apiKey)

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		response := Response{Response: "Error connecting to AI service."}
		json.NewEncoder(w).Encode(response)
		return
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		response := Response{Response: "Error reading response."}
		json.NewEncoder(w).Encode(response)
		return
	}

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("API Error: %s\n", string(body))
		response := Response{Response: "AI service returned an error. Please try again."}
		json.NewEncoder(w).Encode(response)
		return
	}

	var geminiResp GeminiResponse
	if err := json.Unmarshal(body, &geminiResp); err != nil {
		response := Response{Response: "Error parsing AI response."}
		json.NewEncoder(w).Encode(response)
		return
	}

	var botResponse string
	if len(geminiResp.Candidates) > 0 && len(geminiResp.Candidates[0].Content.Parts) > 0 {
		botResponse = geminiResp.Candidates[0].Content.Parts[0].Text
	}

	if botResponse == "" {
		botResponse = "I'm sorry, I couldn't generate a response. Please try again."
	}

	response := Response{Response: botResponse}
	json.NewEncoder(w).Encode(response)
}
